# ARCANORA — web app

Next.js 15 (App Router) · TypeScript · Tailwind v4 · vitest. Current setup guide; the dated history is in `../WORKPLAN.md`.

## Run locally
```bash
npm install
cp .env.example .env.local   # fill in what you have; see below
npm test                     # unit tests
npm run build && npx next start -p 3100
```

## Environment (`.env.local`, never commit)
| Key | Purpose |
|---|---|
| `DATABASE_URL` | Neon Postgres. Without it a local SQLite file is used (`.data/`). |
| `ANTHROPIC_API_KEY` | AI readings. Without it calculations work and readings return "AI not configured". |
| `AI_DAILY_LIMIT` | AI readings per user per 24 h (default 20). |
| `GOOGLE_CLIENT_ID/SECRET`, `FACEBOOK_CLIENT_ID/SECRET` | External sign-in. Redirect: `<APP_URL>/api/auth/oauth/<google\|facebook>/callback`. |
| `APP_URL` | Public address (production: `https://arcanora.com`). Unset locally = the browser's address. |
| `ADMIN_EMAILS` | Comma-separated admin accounts for `/admin`. |
| `KB_DIR` | Location of `public-kb` (default `../public-kb`). |

## Architecture
| Layer | Where |
|---|---|
| Calculation engines (deterministic, tested) | `src/lib/engines/` — astro (Western, Jyotish), bazi, numerology, tarot, geomancy, runes, lenormand |
| AI interpretation (receives verified data only) | `src/lib/ai/` — roles, knowledge loader, `usage.ts` (per-user limit, safe save) |
| Persistence & auth | `src/lib/db/` (Neon or SQLite, same SQL), `src/lib/auth/` (sessions, passwords, OAuth with PKCE) |
| Admin | `/admin`, `src/lib/admin.ts`, `/api/admin/[action]` (server-side check on every request) |
| Design tokens | `src/styles/theme.css` — exact copy of `../public-kb/design/theme.css` (test-enforced). v1.3 "Lavender & Iris". |

## Product rules
- **No automatic draws** in tarot, Lenormand, runes or geomancy: the user lays out their own cards/runes/dots and enters them; the site teaches the layout and explains the result.
- Guests see the general layer; details and AI readings need an account.
- AI readings are saved to the user's history automatically (stated in `/privacy`); users can delete them.
- Raw books (`../books`) and the OCR archive (`../research/**/text`) never ship; `next.config.ts` lists the runtime files that do.

## Main routes
Pages: `/`, `/astrology-lab`, `/astrology`, `/jyotish`, `/bazi`, `/numerology`, `/destiny-matrix`, `/tarot`, `/lenormand`, `/runes`, `/geomancy`, `/coffee`, `/library`, `/account`, `/admin`, `/privacy`.
APIs: `/api/astrology/chart|reading`, `/api/lab`, `/api/jyotish/chart`, `/api/bazi/chart`, `/api/numerology`, `/api/tarot/reading`, `/api/coffee/reading`, `/api/geomancy/chart`, `/api/runes/cast`, `/api/auth/*`, `/api/admin/*`.
