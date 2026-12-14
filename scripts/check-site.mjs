// Check the actual prerendered output, including every local media and card URL.
import { readFileSync, writeFileSync, statSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import assert from "node:assert/strict";

const base = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const read = file => readFileSync(resolve(base, file), "utf8");
const origin = "https://" + read("dist/CNAME").trim();
const dates = { "/work/inu/": "2026-12-14", "/": "2026-12-14", "/ai-video/": "2026-12-14" };
const media = new Set();
const xml = str => str.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
const seconds = iso => {
  const [, minutes = 0, seconds] = /^PT(?:(\d+)M)?(\d+)S$/.exec(iso);
  return 60 * Number(minutes) + Number(seconds);
};
function checkLink(link, url) {
  const u = new URL(link, url);
  if (u.origin !== origin) return;
  const page = u.pathname.endsWith("/");
  const file = "dist" + u.pathname + (page ? "index.html" : "");
  assert(statSync(resolve(base, file)).size > 0, file);
  if (page && u.hash) assert(read(file).includes(`id="${u.hash.slice(1)}"`), link);
  if (/\.(jpg|jpeg|webp|png|ico|mp4)$/.test(file)) media.add(u.pathname);
}
const sitemap = [`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"
        xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">`];
for (const [path, date] of Object.entries(dates)) {
  const url = origin + path;
  const html = read("dist" + path + "index.html");
  assert.equal((html.match(/<h1\b/g) || []).length, 1, url);
  assert(html.includes(`rel="canonical" href="${url}"`));
  assert(html.includes(`property="og:url" content="${url}"`));
  assert(html.includes('name="robots" content="index,follow'));
  assert(!/noindex|네이버_서치|구글_서치/.test(html));
  if (path === "/") {
    assert(!/검단구|public-(main|sub)\.jpg/.test(html));
    assert.equal((html.match(/<article\b/g) || []).length, 9);
  }
  const graph = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]+?)<\/script>/)[1])["@graph"];
  const videos = graph.filter(x => x["@type"] === "VideoObject");
  const faq = graph.find(x => x["@type"] === "FAQPage")?.mainEntity ?? [];
  const text = html.split("<body>")[1].replace(/<[^>]*>/g, "").replaceAll("&amp;", "&");
  for (const q of faq) assert(text.includes(q.name) && text.includes(q.acceptedAnswer.text), q.name);
  assert.equal((html.match(/<details\b/g) || []).length, faq.length);
  const decorations = html.match(/<video\b[^>]*aria-hidden="true"[^>]*>/g) || [];
  assert.equal(decorations.length, path === "/" ? 1 : 0);
  assert.equal((html.match(/<video\b/g) || []).length, videos.length + decorations.length);
  if (path === "/work/inu/") {
    const episodes = graph.find(x => x["@type"] === "CreativeWorkSeries").hasPart;
    assert.equal(new Set(episodes.map(e => e.url)).size, 5);
    for (const [i, ep] of episodes.entries()) {
      assert.equal(ep.episodeNumber, i + 1);
      assert(html.includes(`href="${ep.url}"`) && html.includes(`src="${new URL(ep.image).pathname}"`));
      assert(text.includes(ep.name) && text.includes(ep.description));
      const s = seconds(ep.duration);
      assert(text.includes(`${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`));
    }
  }
  assert(graph.some(x => x["@type"] === "Organization" && x.name === "930스튜디오"));
  assert(graph.some(x => x["@type"] === "WebPage" && x.url === url));
  for (const [, attr, link] of html.matchAll(/(src|href|poster|content)="([^"]+)"/g)) {
    if (attr === "content" && !link.startsWith("https:")) continue;
    if (/^(\/|#|https?:)/.test(link)) checkLink(link, url);
  }
  for (const [img] of html.matchAll(/<img\b[^>]*>/g)) assert(/ alt="/.test(img), img);
  sitemap.push("  <url>", `    <loc>${url}</loc>`, `    <lastmod>${date}</lastmod>`);
  const stills = new Set(Array.from(html.matchAll(/<img\b[^>]*?src="([^"]+)"/g), m => m[1])
    .filter(src => !src.includes("/client-")));
  for (const src of stills) sitemap.push(`    <image:image><image:loc>${xml(origin + src)}</image:loc></image:image>`);
  for (const video of videos) {
    const id = video["@id"].split("#")[1];
    const figure = html.split(`<figure id="${id}"`)[1]?.split("</figure>")[0];
    assert(figure?.includes(`poster="${new URL(video.thumbnailUrl).pathname}"`), id);
    assert(figure.includes(`src="${new URL(video.contentUrl).pathname}"`), id);
    assert(text.includes(video.description), id);
    sitemap.push(`    <video:video>
      <video:thumbnail_loc>${xml(video.thumbnailUrl)}</video:thumbnail_loc>
      <video:title>${xml(video.name)}</video:title>
      <video:description>${xml(video.description)}</video:description>
      <video:content_loc>${xml(video.contentUrl)}</video:content_loc>
      <video:duration>${seconds(video.duration)}</video:duration>
      <video:publication_date>${video.uploadDate}</video:publication_date>
    </video:video>`);
  }
  sitemap.push("  </url>");
  console.log(`${url} H1 1 · images ${stills.size} · videos ${videos.length} · FAQ ${faq.length}`);
}
sitemap.push("</urlset>", "");
const output = sitemap.join("\n");
if (process.argv.includes("--update-sitemap")) {
  writeFileSync(resolve(base, "public/sitemap.xml"), output);
  writeFileSync(resolve(base, "dist/sitemap.xml"), output);
}
assert.equal(read("dist/sitemap.xml"), output, "Run npm run sitemap after changing media or dates");
assert(read("dist/robots.txt").includes("Sitemap: " + origin + "/sitemap.xml"));
assert(read("dist/404.html").includes('content="noindex,follow"'));
for (const [, link] of read("dist/llms.txt").matchAll(/\]\((https:\/\/[^)]+)\)/g)) checkLink(link, origin);
console.log(`Validated ${media.size} local media files and all internal links.`);
