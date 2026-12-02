import path from "node:path";
import type { NextConfig } from "next";

/**
 * Runtime files outside web/ (audit 2026-11-29). The Library, the AI reader and the tarot source layers read
 * these at request time, so they must be packed into the server bundle when deploying (e.g. Vercel). Only these
 * curated files ship: the raw books (books/) and the OCR archive (research/**\/text) are never included.
 */
const RUNTIME_FILES = [
  "../public-kb/library/catalog.json",
  "../public-kb/CLAUDE.md",
  "../public-kb/PROJECT-INSTRUCTIONS.md",
  "../public-kb/knowledge/**/*.md",
  "../public-kb/style/**/*.md",
  "../research/tarot/*/meanings.json",
  "../research/tarot/*/meanings.ka.json",
  "../research/tarot/*/meanings.ru.json",
];

const nextConfig: NextConfig = {
  // Self-contained server bundle for the Docker / Google Cloud Run image (see ../Dockerfile).
  output: "standalone",
  // Images are pre-optimised files; skipping the runtime optimiser avoids a native dependency in the container.
  images: { unoptimized: true },
  outputFileTracingRoot: path.resolve(__dirname, ".."),
  outputFileTracingIncludes: { "/**": RUNTIME_FILES },
  outputFileTracingExcludes: { "/**": ["../books/**", "../research/**/text/**", "../research/**/text-decoded/**", "../tools/**"] },
  // Baseline security headers (full-suite test 2026-12-02). No CSP yet: inline theme/JSON-LD scripts would need nonces.
  async headers() {
    return [{
      source: "/:path*",
      headers: [
        { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" },
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "X-Frame-Options", value: "SAMEORIGIN" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(self), payment=()" },
      ],
    }];
  },
};

export default nextConfig;
