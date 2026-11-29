"use client";
import { useMemo, useState } from "react";
import { useLang } from "@/components/LangProvider";
import { NatalWheel } from "@/components/diagrams/natal/NatalWheel";
import { SpreadBoard } from "@/components/diagrams/tarot/SpreadBoard";
import { CupMap } from "@/components/diagrams/cup/CupMap";
import { TreeOfLifeFigure } from "@/components/diagrams/tree/TreeOfLife";
import { SAMPLE_CHART, SAMPLE_DRAW } from "@/data/fixtures/sample-chart";
import { SAMPLE_CUP } from "@/data/fixtures/sample-cup";
import { SPREADS } from "@/data/spreads";
import { pathOfTrump, type BodyId, type TrumpId } from "@/data/correspondences";

/** Design review page: every diagram rendered from fictional fixture JSON only (DIAGRAMS-SPEC §6). */
export default function DiagramsPage() {
  const { t, lang } = useLang();
  const [sel, setSel] = useState<BodyId | null>("saturn");
  const [cupSel, setCupSel] = useState<string | null>(null);
  const [handle, setHandle] = useState(3);
  const cup = useMemo(() => SAMPLE_CUP.map((o) => ({ ...o, shape: o.shape[lang] })), [lang]);
  const highlight = {
    sephirot: SAMPLE_DRAW.cards.filter((c) => !c.cardId.startsWith("major-")).map((c) => Number(c.cardId.split("-")[1])).filter((n) => n <= 10),
    paths: SAMPLE_DRAW.cards.filter((c) => c.cardId.startsWith("major-")).map((c) => pathOfTrump(c.cardId.slice(6) as TrumpId).path),
  };

  return (
    <div className="stack" style={{ ["--stack-gap" as string]: "var(--space-7)" }}>
      <header>
        <p className="overline">{t("sample")}</p>
        <h1>{t("diagrams_title")}</h1>
      </header>
      <div style={{ display: "grid", gap: "var(--space-6)", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 22rem), 1fr))" }}>
        <section className="card" style={{ background: "var(--bg-sunken)" }}>
          <p className="overline">{t("astro_title")}</p>
          <NatalWheel data={SAMPLE_CHART} selected={sel} onSelect={setSel} />
        </section>
        <section className="card">
          <p className="overline">{t("stage1")}</p>
          <CupMap observations={cup} selected={cupSel} onSelect={(o) => setCupSel(o.id)} handleClock={handle} onRotate={setHandle} />
        </section>
      </div>
      <section className="card" style={{ background: "var(--bg-sunken)" }}>
        <p className="overline">{t("tarot_title")}</p>
        <SpreadBoard def={SPREADS[SAMPLE_DRAW.spread]} keys={SAMPLE_DRAW.cards.map((c) => c.positionKey)}
          entries={SAMPLE_DRAW.cards.map((c) => ({ cardId: c.cardId, reversed: c.reversed }))} deck={SAMPLE_DRAW.deck} selected={null} onSlot={() => {}} />
      </section>
      <section className="card">
        <p className="overline">{t("tree_title")}</p>
        <TreeOfLifeFigure highlight={highlight} caption={t("tree_hint")} />
      </section>
    </div>
  );
}
