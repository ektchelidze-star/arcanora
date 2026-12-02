/**
 * ARCANORA mark (original design, 2026-11-29): an orbit ring with one planet, an eight-pointed star,
 * and an "A" whose crossbar is a horizon arc, crowned by a small star. Pure SVG, colours from tokens.
 * `spin`: entry turn, then the orbit keeps rotating slowly while the page is open (owner 2026-11-29);
 * prefers-reduced-motion is handled globally in theme.css.
 */
export const BRAND = { name: "ARCANORA", domain: "arcanora.online" } as const;

export function LogoMark({ size = 28, spin = false, title }: { size?: number; spin?: boolean; title?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" role={title ? "img" : undefined} aria-hidden={title ? undefined : true} aria-label={title}>
      <style>{`
        .ao-orbit{transform-origin:32px 32px}
        .ao-spin .ao-orbit{animation:ao-turn 1.6s cubic-bezier(0.05,0.7,0.1,1) both, ao-loop 24s linear 1.6s infinite}
        @keyframes ao-loop{from{transform:rotate(0)}to{transform:rotate(360deg)}}
        .ao-spin .ao-core{animation:ao-rise 1.1s cubic-bezier(0.05,0.7,0.1,1) .35s both}
        @keyframes ao-turn{from{transform:rotate(-200deg);opacity:.2}to{transform:rotate(0);opacity:1}}
        @keyframes ao-rise{from{opacity:0;transform:translateY(3px)}to{opacity:1;transform:none}}
      `}</style>
      <g className={spin ? "ao-spin" : undefined}>
        <g className="ao-orbit">
          <circle cx="32" cy="32" r="29" stroke="var(--accent)" strokeWidth="1.25" />
          <circle cx="32" cy="32" r="23.5" stroke="var(--accent)" strokeWidth="0.75" strokeDasharray="1.5 3.2" opacity="0.7" />
          <circle cx="53.5" cy="13.5" r="2.4" fill="var(--accent)" />
          {/* eight-pointed star rays */}
          {Array.from({ length: 8 }, (_, i) => {
            const a = (i * Math.PI) / 4;
            const r1 = 25.5, r2 = 28.2;
            return <line key={i} x1={32 + r1 * Math.cos(a)} y1={32 + r1 * Math.sin(a)} x2={32 + r2 * Math.cos(a)} y2={32 + r2 * Math.sin(a)} stroke="var(--accent)" strokeWidth="1.1" strokeLinecap="round" />;
          })}
        </g>
        <g className="ao-core" stroke="var(--accent)" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 46 L32 15 L44 46" strokeWidth="2" />
          <path d="M23.5 37.5 Q32 33 40.5 37.5" strokeWidth="1.5" />
          <path d="M32 9.5 l1.1 2.4 2.4 1.1 -2.4 1.1 -1.1 2.4 -1.1 -2.4 -2.4 -1.1 2.4 -1.1 Z" fill="var(--accent)" stroke="none" />
        </g>
      </g>
    </svg>
  );
}

export function Wordmark({ size = "1rem" }: { size?: string }) {
  return (
    <span style={{ fontFamily: "var(--font-display)", fontWeight: 600, letterSpacing: "0.22em", fontSize: size, color: "var(--text)" }}>
      {BRAND.name}
    </span>
  );
}
