"use client";
import { IAMBLICHUS_NUMBER, MACROBIUS_NUMBER, NUMBER_TABLE, numberToSephira, TRUMP, TRUMP_ORDER } from "@/data/correspondences";
import { IAMBLICHUS_NAME, MACROBIUS_NAME, PHASE_NAME, SEPHIRA_NAME, trumpName, VIRTUE_NAME } from "@/data/names";
import { useLang } from "./LangProvider";

/** The classical description of a number: Macrobius, or Iamblichus where Macrobius is silent (5, 9). */
export function ClassicalNumber({ n }: { n: number }) {
  const { lang, t } = useLang();
  const mac = MACROBIUS_NUMBER[n];
  const iam = IAMBLICHUS_NUMBER[n];
  if (mac) return <>{MACROBIUS_NAME[mac][lang]}</>;
  if (iam) return <>{IAMBLICHUS_NAME[iam][lang]}</>;
  return <span style={{ color: "var(--text-muted)" }}>{t("m_macrobius_missing")}</span>;
}

/**
 * Meaning of a number 1–9 assembled only from the knowledge base:
 * Macrobius' arithmology, Iamblichus (5, 9), the tarot number table (sephira, Papus phase, Reed virtue/vice),
 * parity, and the major arcanum with the same number (correspondence-synthesis.md §VII-ბ.3).
 */
export function NumberMeaning({ n }: { n: number }) {
  const { lang, t } = useLang();
  const mac = MACROBIUS_NUMBER[n];
  const iam = IAMBLICHUS_NUMBER[n];
  const row = NUMBER_TABLE[n];
  const seph = numberToSephira(n);
  const trump = TRUMP_ORDER[n];
  return (
    <dl style={{ display: "grid", gap: "var(--space-3)", margin: 0 }}>
      {mac && <Item label={t("m_macrobius")}>{MACROBIUS_NAME[mac][lang]}</Item>}
      {iam && <Item label={t("m_iamblichus")}>{IAMBLICHUS_NAME[iam][lang]}</Item>}
      {!mac && !iam && <Item label={t("m_macrobius")}><span style={{ color: "var(--text-muted)" }}>{t("m_macrobius_missing")}</span></Item>}
      <Item label={t("m_parity")}>{n % 2 ? t("odd") : t("even")}</Item>
      {row && <Item label={t("m_sephira")}>{n} · {SEPHIRA_NAME[seph.id][lang]}</Item>}
      {row && <Item label={t("m_phase")}>{PHASE_NAME[row.phase][lang]}</Item>}
      {row && <Item label={t("m_virtue")}>{VIRTUE_NAME[row.virtue][lang]}{row.vice ? ` / ${VIRTUE_NAME[row.vice][lang]}` : ""}</Item>}
      {trump && (
        <Item label={t("m_trump")}>
          <span className="glyph" style={{ marginInlineEnd: "var(--space-2)" }}>{TRUMP[trump].letter}</span>
          {n} · {trumpName(trump, lang)}
        </Item>
      )}
    </dl>
  );
}

function Item({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <dt className="caption">{label}</dt>
      <dd style={{ margin: 0 }}>{children}</dd>
    </div>
  );
}
