import type { Metadata } from "next";
import { cookies } from "next/headers";
import {
  Noto_Sans, Noto_Sans_Georgian, Noto_Sans_Hebrew, Noto_Sans_Symbols, Noto_Sans_Symbols_2, Noto_Serif_Georgian, Playfair_Display,
} from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { LangProvider, type SessionUser, type Theme } from "@/components/LangProvider";
import { currentUser } from "@/lib/auth/session";
import { IntroSplash } from "@/components/brand/IntroSplash";
import { SiteHeader } from "@/components/SiteHeader";
import { Footer } from "@/components/Footer";
import { SiteState } from "@/components/SiteState";
import type { Lang } from "@/lib/i18n";

// Fonts listed in theme.css §0. FiraGO (text face) must be self-hosted; until its files are added the
// theme's own fallback, Noto Sans Georgian + Noto Sans, is used.
const playfair = Playfair_Display({ subsets: ["latin", "cyrillic"], weight: ["500", "600"], display: "swap" });
const serifKa = Noto_Serif_Georgian({ subsets: ["georgian"], weight: ["500", "600"], display: "swap" });
const sansKa = Noto_Sans_Georgian({ subsets: ["georgian"], weight: ["400", "600"], display: "swap" });
const sans = Noto_Sans({ subsets: ["latin", "cyrillic"], weight: ["400", "600"], display: "swap" });
const symbols2 = Noto_Sans_Symbols_2({ subsets: ["symbols"], weight: "400", display: "swap" });
const symbols = Noto_Sans_Symbols({ subsets: ["symbols"], weight: "400", display: "swap" });
// Georgian headings: BPG Glaho (GPL edition, self-hosted; see src/fonts/LICENSE-BPG-Glaho.txt). Playfair has no
// Georgian glyphs, so Georgian letters fall through to Glaho while Latin/Cyrillic stay in Playfair — per glyph,
// so the switch follows the language automatically.
const glaho = localFont({ src: "../fonts/BPG_Glaho_GPL_2011.ttf", weight: "400", style: "normal", display: "swap", fallback: ["Noto Serif Georgian", "serif"] });
const hebrew = Noto_Sans_Hebrew({ subsets: ["hebrew"], weight: "400", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://arcanora.com"),
  title: { default: "ARCANORA", template: "%s · ARCANORA" },
  description: "Computable esoteric systems, historical grimoires and deep astrological analysis: Astrology Lab, Esoteric Calculators, Grimoire & Occult Library.",
  icons: { icon: "/icon.svg" },
  openGraph: { title: "ARCANORA", siteName: "ARCANORA", url: "https://arcanora.com", type: "website" },
};

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const jar = await cookies();
  const u = await currentUser();
  const sessionUser: SessionUser | null = u ? { id: u.id, displayName: u.display_name, email: u.email, defaultDeck: u.default_deck as SessionUser["defaultDeck"] } : null;
  const lang = (["ka", "en", "ru"].includes(jar.get("mm-lang")?.value ?? "") ? jar.get("mm-lang")!.value : "ka") as Lang;
  const theme = (jar.get("mm-theme")?.value === "light" ? "light" : "dark") as Theme;

  // Bind the theme's font tokens to the self-hosted next/font families (same order as theme.css).
  const fontTokens = {
    "--font-display": `${playfair.style.fontFamily}, ${glaho.style.fontFamily}, ${serifKa.style.fontFamily}, Georgia, serif`,
    "--font-text": `"FiraGO", ${sansKa.style.fontFamily}, ${sans.style.fontFamily}, system-ui, sans-serif`,
    "--font-symbol": `${symbols2.style.fontFamily}, ${symbols.style.fontFamily}, ${hebrew.style.fontFamily}, "Segoe UI Symbol", sans-serif`,
  } as React.CSSProperties;

  return (
    <html lang={lang} data-theme={theme} style={fontTokens}>
      <body>
        <LangProvider initialLang={lang} initialTheme={theme} initialUser={sessionUser}>
          <a href="#main" className="visually-hidden">Skip to content</a>
          <IntroSplash />
          <SiteHeader />
          <main id="main" className="container" style={{ paddingBlock: "var(--space-7)", minHeight: "70vh" }}><SiteState>{children}</SiteState></main>
          <Footer />
        </LangProvider>
      </body>
    </html>
  );
}
