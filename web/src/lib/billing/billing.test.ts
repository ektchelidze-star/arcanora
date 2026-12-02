import { beforeEach, describe, expect, it } from "vitest";
import { createHash } from "node:crypto";
import { q, resetDbForTests } from "@/lib/db";
import { createUser } from "@/lib/db/users";
import { FREE_AI, aiAllowance, releaseQuota, reserveAi, reserveHelper } from "@/lib/ai/usage";
import { flittSignature, verifyFlitt } from "./flitt";
import { addMonths, activeSubscription, grantSubscription } from "./subscription";
import { applyCallback, createPayment } from "./payments";
import { MAX_ACCOUNTS_PER_DEVICE, logSignup, signupBlocked } from "./signup";
import { ipNetwork } from "./device";

beforeEach(() => { resetDbForTests(); process.env.ADMIN_EMAILS = "boss@example.com"; process.env.FREE_TRIAL_ENFORCED = "1"; delete process.env.AI_DAILY_LIMIT; });

const req = (o: { did?: string; fp?: string; ip?: string } = {}) => new Request("https://arcanora.online/api/x", {
  method: "POST",
  headers: {
    ...(o.did ? { cookie: `other=1; mm_did=${o.did}` } : {}),
    ...(o.fp ? { "x-mm-fp": o.fp } : {}),
    "x-forwarded-for": o.ip ?? "31.146.10.20",
  },
});
const DEV_A = { did: "aaaaaaaa-1111-2222-3333-444444444444", fp: "ab".repeat(20) };
const DEV_B = { did: "bbbbbbbb-1111-2222-3333-444444444444", fp: "cd".repeat(20) };
const status = async (r: Response | null) => (r ? [r.status, (await r.json()).error] : null);

describe("Flitt signature (docs.flitt.com worked example)", () => {
  it("joins the secret and sorted non-empty values with |", () => {
    const params = { order_id: "TestOrder2", merchant_id: 1549901, order_desc: "Test payment", amount: 1000, currency: "GEL", server_callback_url: "http://myshop/callback/", empty: "" };
    const want = createHash("sha1").update("test|1000|GEL|1549901|Test payment|TestOrder2|http://myshop/callback/").digest("hex");
    expect(flittSignature("test", params)).toBe(want);
  });
  it("verifies a callback and rejects a tampered one", () => {
    const body: Record<string, unknown> = { order_id: "o1", order_status: "approved", amount: "1500", currency: "GEL", merchant_id: 1549901, response_signature_string: "**" };
    body.signature = flittSignature("test", body);
    expect(verifyFlitt("test", body)).toBe(true);
    expect(verifyFlitt("test", { ...body, amount: "1" })).toBe(false);
    expect(verifyFlitt("other", body)).toBe(false);
  });
});

describe("free generations", () => {
  it(`gives ${FREE_AI} free generations, then asks for a subscription`, async () => {
    const u = await createUser("a@example.com", "h", "A", "ka");
    for (let i = 0; i < FREE_AI; i++) expect(await reserveAi(u.id, req(DEV_A))).toBeNull();
    expect(await status(await reserveAi(u.id, req(DEV_A)))).toEqual([402, "trial_exhausted"]);
    expect((await aiAllowance(u.id)).free).toEqual({ limit: FREE_AI, used: FREE_AI });
  });
  it("a failed generation is given back", async () => {
    const u = await createUser("a@example.com", "h", "A", "ka");
    await reserveAi(u.id, req(DEV_A)); await releaseQuota(u.id);
    expect((await aiAllowance(u.id)).free.used).toBe(0);
  });
  it("a second account on the same browser gets no free generations", async () => {
    const a = await createUser("a@example.com", "h", "A", "ka"), b = await createUser("b@example.com", "h", "B", "ka");
    expect(await reserveAi(a.id, req(DEV_A))).toBeNull();
    expect(await status(await reserveAi(b.id, req(DEV_A)))).toEqual([402, "trial_device_used"]);
    expect(await status(await reserveAi(b.id, req(DEV_B)))).toEqual([402, "trial_exhausted"]); // stays used up
  });
  it("same fingerprint + same network (e.g. private window) counts as the same device", async () => {
    const a = await createUser("a@example.com", "h", "A", "ka"), b = await createUser("b@example.com", "h", "B", "ka");
    expect(await reserveAi(a.id, req(DEV_A))).toBeNull();
    expect(await status(await reserveAi(b.id, req({ did: DEV_B.did, fp: DEV_A.fp, ip: "31.146.10.99" })))).toEqual([402, "trial_device_used"]);
  });
  it("same phone model on another network is a different device", async () => {
    const a = await createUser("a@example.com", "h", "A", "ka"), b = await createUser("b@example.com", "h", "B", "ka");
    expect(await reserveAi(a.id, req(DEV_A))).toBeNull();
    expect(await reserveAi(b.id, req({ did: DEV_B.did, fp: DEV_A.fp, ip: "188.129.5.6" }))).toBeNull();
  });
  it("requires the device signals for the first claim", async () => {
    const u = await createUser("a@example.com", "h", "A", "ka");
    expect(await status(await reserveAi(u.id, req()))).toEqual([403, "device_unverified"]);
  });
  it("photo recognition uses only the daily cap, not the free generations", async () => {
    const u = await createUser("a@example.com", "h", "A", "ka");
    expect(await reserveHelper(u.id)).toBeNull();
    expect((await aiAllowance(u.id)).free.used).toBe(0);
  });
});

describe("subscriptions", () => {
  it("adds calendar months and clamps to the month's last day", () => {
    expect(addMonths(new Date("2026-01-31T10:00:00Z"), 1).toISOString()).toBe("2026-02-28T10:00:00.000Z");
    expect(addMonths(new Date("2026-08-15T00:00:00Z"), 6).toISOString()).toBe("2027-02-15T00:00:00.000Z");
  });
  it("subscribers get the daily cap instead of free generations; renewals stack", async () => {
    process.env.AI_DAILY_LIMIT = "2";
    const u = await createUser("a@example.com", "h", "A", "ka");
    const now = new Date("2026-12-02T00:00:00Z");
    await grantSubscription(u.id, "m1", "admin", null, now);
    const r2 = await grantSubscription(u.id, "m3", "admin", null, now);
    expect(r2.endsAt).toBe("2027-04-02T00:00:00.000Z");
    expect(await reserveAi(u.id, req())).toBeNull();
    expect(await reserveAi(u.id, req())).toBeNull();
    expect(await status(await reserveAi(u.id, req()))).toEqual([429, "quota_exceeded"]);
    expect((await aiAllowance(u.id)).free.used).toBe(0);
  });
  it("admins are not limited by the free generations", async () => {
    const u = await createUser("boss@example.com", "h", "Boss", "ka");
    for (let i = 0; i < FREE_AI + 2; i++) expect(await reserveAi(u.id, req())).toBeNull();
  });
});

describe("payment callback", () => {
  it("approved payment grants once; amount mismatch and unknown orders are refused", async () => {
    const u = await createUser("a@example.com", "h", "A", "ka");
    await createPayment("arc_1", u.id, "m3", 3900, "GEL");
    expect(await applyCallback({ order_id: "arc_1", order_status: "approved", amount: "100", currency: "GEL" })).toBe("mismatch");
    expect(await activeSubscription(u.id)).toBeNull();
    expect(await applyCallback({ order_id: "nope", order_status: "approved", amount: "3900", currency: "GEL" })).toBe("unknown_order");
    expect(await applyCallback({ order_id: "arc_1", order_status: "approved", amount: "3900", currency: "GEL", payment_id: "77" })).toBe("ok");
    expect(await applyCallback({ order_id: "arc_1", order_status: "approved", amount: "3900", currency: "GEL", payment_id: "77" })).toBe("ok");
    expect((await q("SELECT id FROM subscriptions WHERE user_id = $1", [u.id])).length).toBe(1);
    expect((await q<{ status: string }>("SELECT status FROM payments WHERE order_id = 'arc_1'"))[0].status).toBe("approved");
  });
  it("a declined payment grants nothing", async () => {
    const u = await createUser("a@example.com", "h", "A", "ka");
    await createPayment("arc_2", u.id, "m1", 1500, "GEL");
    expect(await applyCallback({ order_id: "arc_2", order_status: "declined", amount: 1500, currency: "GEL" })).toBe("ok");
    expect(await activeSubscription(u.id)).toBeNull();
  });
});

describe("sign-up limits", () => {
  it(`allows ${MAX_ACCOUNTS_PER_DEVICE} accounts per device, then refuses`, async () => {
    for (let i = 0; i < MAX_ACCOUNTS_PER_DEVICE; i++) {
      expect(await signupBlocked(req(DEV_A))).toBeNull();
      await logSignup(req(DEV_A), `u${i}`);
    }
    expect(await signupBlocked(req(DEV_A))).toBe("too_many_accounts_device");
    expect(await signupBlocked(req({ ...DEV_B, ip: "5.5.5.5" }))).toBeNull();
  });
  it("limits sign-ups per IP per day", async () => {
    for (let i = 0; i < 5; i++) await logSignup(req({ did: `dddddddd-0000-0000-0000-00000000000${i}`, ip: "9.9.9.9" }), `u${i}`);
    expect(await signupBlocked(req({ did: "eeeeeeee-0000-0000-0000-000000000000", ip: "9.9.9.9" }))).toBe("too_many_signups");
  });
  it("groups IPv4 by /24 and IPv6 by /64", () => {
    expect(ipNetwork("31.146.10.20")).toBe("31.146.10");
    expect(ipNetwork("::ffff:31.146.10.20")).toBe("31.146.10");
    expect(ipNetwork("2a02:abcd:1:2:3:4:5:6")).toBe("2a02:abcd:1:2");
  });
});

describe("switch", () => {
  it("with FREE_TRIAL_ENFORCED off, everyone has only the daily cap (no paywall before payments are live)", async () => {
    process.env.FREE_TRIAL_ENFORCED = "0";
    const u = await createUser("a@example.com", "h", "A", "ka");
    for (let i = 0; i < FREE_AI + 2; i++) expect(await reserveAi(u.id, req())).toBeNull();
    expect((await aiAllowance(u.id)).free.used).toBe(0);
  });
});
