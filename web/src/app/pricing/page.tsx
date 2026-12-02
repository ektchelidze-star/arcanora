"use client";
import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useLang } from "@/components/LangProvider";
import { LoginPrompt } from "@/components/LoginPrompt";
import { postJson } from "@/lib/client";
import type { Lang } from "@/lib/i18n";

/**
 * Subscriptions (owner decisions 2026-12-02): 3 free AI generations per account, then one-time 1/3/6-month plans
 * paid through Flitt. DRAFT TEXTS: the owner will replace them; prices come from /admin.
 */
type T3 = Record<Lang, string>;
const L = (ka: string, en: string, ru: string): T3 => ({ ka, en, ru });
type Plan = "m1" | "m3" | "m6";
interface Status {
  prices: Record<Plan, number | null>; currency: string; payments_enabled: boolean;
  user: null | {
    subscription: { plan: string; endsAt: string } | null; free: { limit: number; used: number }; daily: { limit: number; used: number };
    payments: { order: string; plan: string; amount: number; status: string; at: string }[];
  };
}
const T = {
  title: L("გამოწერა", "Subscription", "Подписка"),
  lead: L("რეგისტრაციის შემდეგ გაქვს 3 უფასო AI წაკითხვა ნებისმიერ მოდულში. შემდეგ აირჩიე გამოწერა — ერთჯერადი გადახდა, ავტომატური განახლების გარეშე.",
    "After signing up you get 3 free AI readings in any module. After that, choose a subscription — a one-time payment with no automatic renewal.",
    "После регистрации у тебя 3 бесплатных ИИ-толкования в любом модуле. Затем выбери подписку — разовая оплата без автоматического продления."),
  plan: { m1: L("1 თვე", "1 month", "1 месяц"), m3: L("3 თვე", "3 months", "3 месяца"), m6: L("6 თვე", "6 months", "6 месяцев") } as Record<Plan, T3>,
  perDay: L("დღეში 20-მდე AI წაკითხვა", "Up to 20 AI readings a day", "До 20 ИИ-толкований в день"),
  buy: L("გადახდა", "Pay", "Оплатить"),
  soon: L("მალე", "Coming soon", "Скоро"),
  payOff: L("ონლაინ გადახდა მალე ჩაირთვება.", "Online payment will be available soon.", "Онлайн-оплата скоро будет доступна."),
  free: L("უფასო წაკითხვები", "Free readings", "Бесплатные толкования"),
  active: L("გამოწერა აქტიურია", "Subscription active until", "Подписка активна до"),
  today: L("დღეს გამოყენებული", "Used today", "Использовано сегодня"),
  login: L("გამოწერისთვის შედი ანგარიშში.", "Sign in to subscribe.", "Войди, чтобы оформить подписку."),
  order: L("შენი გადახდა", "Your payment", "Твой платёж"),
  st: { approved: L("დადასტურდა — გამოწერა ჩაირთო", "Approved — subscription is active", "Подтверждён — подписка активна"),
    created: L("მოლოდინში… თუ გადაიხადე, რამდენიმე წამში განახლდება", "Pending… if you paid, this updates in a few seconds", "Ожидание… если ты оплатил(а), обновится через несколько секунд"),
    processing: L("მუშავდება…", "Processing…", "Обрабатывается…"),
    declined: L("უარყოფილია", "Declined", "Отклонён"), expired: L("ვადა გაუვიდა", "Expired", "Истёк"), reversed: L("დაბრუნებულია", "Refunded", "Возвращён") } as Record<string, T3>,
  err: L("გადახდა ვერ დაიწყო. სცადე თავიდან.", "Could not start the payment. Please try again.", "Не удалось начать оплату. Попробуй ещё раз."),
};

function Pricing() {
  const { lang, user } = useLang();
  const order = useSearchParams().get("order");
  const [s, setS] = useState<Status | null>(null), [busy, setBusy] = useState<Plan | null>(null), [err, setErr] = useState(false);
  const load = () => fetch("/api/billing/status").then((r) => r.json()).then(setS).catch(() => {});
  useEffect(() => { load(); }, [user]);
  const pay = s?.user?.payments.find((p) => p.order === order);
  // After returning from Flitt the callback may arrive a moment later: poll briefly while the order is pending.
  useEffect(() => {
    if (!order || (pay && pay.status !== "created" && pay.status !== "processing")) return;
    const id = setTimeout(load, 3000); return () => clearTimeout(id);
  }, [order, pay?.status, s]);

  async function buy(plan: Plan) {
    setBusy(plan); setErr(false);
    try { const r = await postJson<{ url: string }>("/api/billing/checkout", { plan, language: lang }); location.href = r.url; }
    catch { setErr(true); setBusy(null); }
  }
  const fmtDate = (iso: string) => new Date(iso).toLocaleDateString(lang === "ka" ? "ka-GE" : lang === "ru" ? "ru-RU" : "en-GB", { day: "numeric", month: "long", year: "numeric" });

  return (
    <div className="stack" style={{ ["--stack-gap" as string]: "var(--space-6)" }}>
      <header className="stack" style={{ ["--stack-gap" as string]: "var(--space-3)" }}>
        <p className="overline">ARCANORA</p>
        <h1>{T.title[lang]}</h1>
        <p className="lead" style={{ margin: 0 }}>{T.lead[lang]}</p>
      </header>

      {order && (
        <div className="card" role="status">
          <strong>{T.order[lang]}: </strong>{T.st[pay?.status ?? "created"]?.[lang] ?? pay?.status}
        </div>
      )}

      {s?.user && (
        <div className="card stack" style={{ ["--stack-gap" as string]: "var(--space-2)" }}>
          {s.user.subscription
            ? <><p style={{ margin: 0 }}><strong>{T.active[lang]}:</strong> {fmtDate(s.user.subscription.endsAt)}</p>
              <p className="caption" style={{ margin: 0 }}>{T.today[lang]}: {s.user.daily.used} / {s.user.daily.limit}</p></>
            : <p style={{ margin: 0 }}><strong>{T.free[lang]}:</strong> {s.user.free.limit - s.user.free.used} / {s.user.free.limit}</p>}
        </div>
      )}

      <div className="grid-auto" style={{ display: "grid", gap: "var(--space-4)", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))" }}>
        {(["m1", "m3", "m6"] as Plan[]).map((p) => {
          const price = s?.prices[p] ?? null;
          return (
            <section key={p} className="card stack" style={{ ["--stack-gap" as string]: "var(--space-3)" }}>
              <h2 style={{ fontSize: "var(--fs-h3)", margin: 0 }}>{T.plan[p][lang]}</h2>
              <p style={{ fontSize: "var(--fs-h2, 2rem)", margin: 0 }}>{price ? `${price} ₾` : T.soon[lang]}</p>
              <p className="caption" style={{ margin: 0 }}>{T.perDay[lang]}</p>
              {user && price && s?.payments_enabled &&
                <button className="btn btn--primary" disabled={!!busy} onClick={() => buy(p)}>{T.buy[lang]}</button>}
            </section>
          );
        })}
      </div>
      {s && !s.payments_enabled && <p className="caption" style={{ margin: 0 }}>{T.payOff[lang]}</p>}
      {err && <p role="alert" style={{ color: "var(--danger)", margin: 0 }}>{T.err[lang]}</p>}
      {!user && <LoginPrompt text={T.login[lang]} />}
    </div>
  );
}

export default function PricingPage() {
  return <Suspense fallback={null}><Pricing /></Suspense>;
}
