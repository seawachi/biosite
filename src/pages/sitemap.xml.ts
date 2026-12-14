import type { APIRoute } from "astro";
import { localePaths } from "@/lib/seo";

export const GET: APIRoute = ({ site }) => {
  const lastmod = new Date().toISOString().slice(0, 10);
  const entries = Object.entries(localePaths);
  const alternates = entries
    .map(
      ([locale, path]) =>
        `    <xhtml:link rel="alternate" hreflang="${locale}" href="${new URL(path, site).href}"/>`,
    )
    .concat(
      `    <xhtml:link rel="alternate" hreflang="x-default" href="${new URL("/", site).href}"/>`,
    )
    .join("\n");
  const urls = entries
    .map(
      ([, path]) => `  <url>
    <loc>${new URL(path, site).href}</loc>
    <lastmod>${lastmod}</lastmod>
${alternates}
  </url>`,
    )
    .join("\n");
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`;
  return new Response(body, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
};
