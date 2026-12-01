"use client";
import Link from "next/link";
import { useState } from "react";
import { useLang } from "@/components/LangProvider";
import type { Lang } from "@/lib/i18n";
import { AGRIPPA_SOURCE, CORRESPONDENCES, ROW_LABEL } from "@/data/magia-correspondences";
import { KAMEAS, magicConstant } from "@/lib/engines/magia/kamea";
import { DAY_RULER, type MagicPlanet } from "@/lib/engines/magia/planetary-hours";

/** MAGIA — Correspondence Atlas: what Agrippa (Book I, ch. 23–29) places under each planet. */
type T3 = Record<Lang, string>;
const L = (ka: string, en: string, ru: string): T3 => ({ ka, en, ru });
const PL: Record<MagicPlanet, { g: string; t: T3 }> = {
  Saturn: { g: "♄", t: L("სატურნი", "Saturn", "Сатурн") }, Jupiter: { g: "♃", t: L("იუპიტერი", "Jupiter", "Юпитер") },
  Mars: { g: "♂", t: L("მარსი", "Mars", "Марс") }, Sun: { g: "☉", t: L("მზე", "Sun", "Солнце") },
  Venus: { g: "♀", t: L("ვენერა", "Venus", "Венера") }, Mercury: { g: "☿", t: L("მერკური", "Mercury", "Меркурий") },
  Moon: { g: "☽", t: L("მთვარე", "Moon", "Луна") },
};
const DAYS: T3[] = [L("კვირა", "Sunday", "воскресенье"), L("ორშაბათი", "Monday", "понедельник"), L("სამშაბათი", "Tuesday", "вторник"), L("ოთხშაბათი", "Wednesday", "среда"), L("ხუთშაბათი", "Thursday", "четверг"), L("პარასკევი", "Friday", "пятница"), L("შაბათი", "Saturday", "суббота")];
const T = {
  title: L("შესაბამისობათა ატლასი", "Correspondence Atlas", "Атлас соответствий"),
  back: L("← საკურთხეველი", "← Sanctuary", "← Святилище"),
  lead: L("აგრიპას „ოკულტური ფილოსოფიის“ I წიგნში (თ. 23–29) ჩამოთვლილია, რა „ეკუთვნის“ ყოველ პლანეტას: სტიქია, გემო, მეტალი, ქვები, მცენარეები, ცხოველები. აქ მხოლოდ ის არის, რასაც თავად აგრიპა ასახელებს — სხვა ავტორების დანამატების გარეშე. ქვების „სამკურნალო ძალას“ განზრახ არ გადმოვცემთ.",
    "In Book I of Agrippa's Occult Philosophy (ch. 23–29) he lists what “belongs” to each planet: element, taste, metal, stones, plants, animals. Here is only what Agrippa himself names — without later authors' additions. The claimed healing powers of stones are deliberately left out.",
    "В I книге «Оккультной философии» Агриппы (гл. 23–29) перечислено, что «принадлежит» каждой планете: стихия, вкус, металл, камни, растения, животные. Здесь — только то, что называет сам Агриппа, без добавлений позднейших авторов. «Целебные силы» камней намеренно не передаём."),
  day: L("დღე", "Day", "День"), square: L("კამეა", "Kamea", "Камеа"), src: L("წყარო", "Source", "Источник"), p: L("გვ.", "pp.", "с."),
  names: L("მცენარეებისა და ცხოველების სახელები XVII საუკუნის ინგლისურიდან თანამედროვე ქართულზე სავარაუდო იდენტიფიკაციით არის გადმოტანილი; სადაც დარწმუნებული არ ვართ, ლათინური ან ორიგინალი სახელი დავტოვეთ.",
    "Plant and animal names are given by their most likely modern identification from 17th-century English; where we are not sure, the Latin or original name is kept.",
    "Названия растений и животных даны по наиболее вероятному современному отождествлению с английского XVII века; где мы не уверены, оставлено латинское или исходное название."),
};

export default function AtlasPage() {
  const { lang } = useLang();
  const [sel, setSel] = useState<MagicPlanet>("Sun");
  const c = CORRESPONDENCES.find((x) => x.planet === sel)!;
  const k = KAMEAS.find((x) => x.planet === sel)!;
  const day = DAY_RULER.indexOf(sel);
  return (
    <div className="stack" style={{ ["--stack-gap" as string]: "var(--space-4)" }}>
      <p><Link href="/magia">{T.back[lang]}</Link></p>
      <h1>{T.title[lang]}</h1>
      <p className="lead">{T.lead[lang]}</p>
      <div role="tablist" style={{ display: "flex", gap: ".5rem", flexWrap: "wrap", margin: "1rem 0" }}>
        {CORRESPONDENCES.map((x) => (
          <button key={x.planet} role="tab" type="button" className="btn btn--secondary btn--sm" aria-selected={sel === x.planet} onClick={() => setSel(x.planet)}
            style={sel === x.planet ? { outline: "2px solid var(--accent)" } : undefined}>{PL[x.planet].g} {PL[x.planet].t[lang]}</button>
        ))}
      </div>
      <section className="card">
        <h2 style={{ marginTop: 0 }}>{PL[sel].g} {PL[sel].t[lang]}</h2>
        <p className="caption">{T.day[lang]}: {DAYS[day][lang]} · {T.square[lang]}: {k.order}×{k.order} ({magicConstant(k.order)})</p>
        <dl className="mg-atlas">
          {c.rows.map((r) => <div key={r.key}><dt>{ROW_LABEL[r.key][lang]}</dt><dd>{r[lang]}</dd></div>)}
        </dl>
        <p className="caption">{T.src[lang]}: {AGRIPPA_SOURCE}, {c.chapter}, {T.p[lang]} {c.pages}</p>
      </section>
      <p className="caption" style={{ marginTop: "1rem" }}>{T.names[lang]}</p>
    </div>
  );
}
