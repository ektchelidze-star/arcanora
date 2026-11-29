import { redirect } from "next/navigation";
import { currentUser } from "@/lib/auth/session";
import { listProfiles, listReadings } from "@/lib/db/readings";
import { AccountView } from "./AccountView";
import { isAdmin } from "@/lib/admin";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function AccountPage() {
  const user = await currentUser();
  if (!user) redirect("/login?next=/account");
  const profiles = await listProfiles(user.id);
  const readings = (await listReadings(user.id)).map((r) => ({ id: r.id, kind: r.kind, title: r.title, text: r.result_text, createdAt: r.created_at }));
  return (<>
    {isAdmin(user) && (
      <p className="card" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "var(--space-3)", marginBottom: "var(--space-5)" }}>
        <span>Administrator</span><Link href="/admin" className="btn btn--primary btn--sm" style={{ textDecoration: "none" }}>Admin panel →</Link>
      </p>
    )}
    <AccountView user={{ displayName: user.display_name, email: user.email, lang: user.lang, theme: user.theme, defaultDeck: user.default_deck }} profiles={profiles} readings={readings} />
  </>);
}
