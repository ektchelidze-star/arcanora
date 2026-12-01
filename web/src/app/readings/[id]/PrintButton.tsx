"use client";
export function PrintButton({ lang }: { lang: "ka" | "en" | "ru" }) {
  const label = { ka: "დაბეჭდვა / PDF-ად შენახვა", en: "Print / save as PDF", ru: "Печать / сохранить в PDF" }[lang];
  return <button type="button" className="btn btn--secondary btn--sm" onClick={() => window.print()}>{label}</button>;
}
