import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { SITE_ORIGIN } from "../data/site";

export const GET: APIRoute = async () => {
  const scents = (await getCollection("scents"))
    .map((entry) => entry.data)
    .sort((a, b) => a.n - b.n);

  const fixed = (await getCollection("pages"))
    .map((entry) => entry.data)
    .sort((a, b) => a.order - b.order);

  const live = `${SITE_ORIGIN}/`;
  const pages = [
    ...fixed.filter((p) => p.sitemapGroup === "beforeScents").map((p) => p.path),
    ...scents.map((s) => `scents/${s.slug}/`),
    ...fixed.filter((p) => p.sitemapGroup === "afterScents").map((p) => p.path),
  ];

  const xml =
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    pages.map((p) => `<url><loc>${live}${p}</loc></url>\n`).join("") +
    "</urlset>\n";

  return new Response(xml, {
    headers: { "content-type": "application/xml; charset=utf-8" },
  });
};
