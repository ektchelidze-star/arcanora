import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/admin", "/account", "/readings/", "/login"] },
    sitemap: "https://arcanora.online/sitemap.xml",
  };
}
