/**
 * Static pre-rendering for Vercel (no extra dependencies).
 *
 *  1. `vite build`                       → client bundle + dist/index.html template
 *  2. `vite build --ssr src/entry-server.tsx --outDir dist-ssr`
 *  3. this script                         → one HTML file per route, 404.html, sitemap.xml, robots.txt
 *
 * Each file contains the page's real markup plus its own <title>, description, canonical,
 * Open Graph/Twitter tags and JSON-LD, so crawlers and link previews need no JavaScript.
 * Files are written as /buy-usdt.html etc.; vercel.json `cleanUrls` serves them at /buy-usdt.
 */
import { readFile, writeFile, mkdir, rm } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const root = resolve(import.meta.dirname, "..");
const dist = join(root, "dist");
const ssrDir = join(root, "dist-ssr");

const server = await import(
  pathToFileURL(join(ssrDir, "entry-server.js")).href
);
const { render, PAGES, NOT_FOUND_META, headHtml, canonical, SITE_URL } = server;

const template = await readFile(join(dist, "index.html"), "utf8");
if (
  !template.includes("<!--seo:start-->") ||
  !template.includes("<!--app-->")
) {
  throw new Error(
    "dist/index.html is missing the <!--seo:start--> or <!--app--> markers",
  );
}

const fill = (meta, html) =>
  template
    .replace(/<!--seo:start-->[\s\S]*?<!--seo:end-->/, headHtml(meta))
    .replace("<!--app-->", html);

const fileFor = (path) =>
  path === "/" ? "index.html" : `${path.slice(1)}.html`;

let count = 0;
for (const meta of PAGES) {
  const html = await render(meta.path);
  const out = join(dist, fileFor(meta.path));
  await mkdir(dirname(out), { recursive: true });
  await writeFile(out, fill(meta, html));
  count++;
}

// 404: rendered from an unmatched path, served by Vercel with status 404.
await writeFile(
  join(dist, "404.html"),
  fill(NOT_FOUND_META, await render("/__not-found__")),
);

const today = new Date().toISOString().slice(0, 10);
const urls = PAGES.filter((p) => p.sitemap)
  .map(
    (p) =>
      `  <url>\n    <loc>${canonical(p.path)}</loc>\n    <lastmod>${today}</lastmod>\n  </url>`,
  )
  .join("\n");
await writeFile(
  join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
);
await writeFile(
  join(dist, "robots.txt"),
  `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`,
);

await rm(ssrDir, { recursive: true, force: true });
console.log(
  `prerender: ${count} pages + 404.html, sitemap.xml (${PAGES.filter((p) => p.sitemap).length} URLs), robots.txt`,
);
