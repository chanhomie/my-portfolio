// Check the actual prerendered output, including every local media and card URL.
import { readFileSync, writeFileSync, statSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import assert from "node:assert/strict";

const base = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const read = file => readFileSync(resolve(base, file), "utf8");
const origin = "https://" + read("dist/CNAME").trim();
const dates = { "/work/inu/": "2026-12-19", "/": "2026-12-19", "/ai-video/": "2026-12-19" };
const { details, servicePages } = await import(pathToFileURL(resolve(base, "dist-ssr/entry-server.js")).href);
const titles = new Set();
const descriptions = new Set();
const media = new Set();
const watchSet = new Set();
const collections = read("dist/index.html") + read("dist/ai-video/index.html");
for (const detail of details) {
  assert(!(detail.path in dates));
  dates[detail.path] = "2026-12-19";
  assert(collections.includes('href="' + detail.path + '"'), "No internal link to " + detail.path);
}
assert.deepEqual(servicePages.map(s=>s.service), ["콘텐츠 제작","숏드라마 제작","광고 제작"]);
for (const s of servicePages) {
  assert(!(s.path in dates));
  dates[s.path] = "2026-12-19";
  assert(read("dist/index.html").split("<body>")[1].includes('href="' + s.path + '"'), s.path);
  const inbound = ["/work/inu/", "/ai-video/", ...details.map(d => d.path)]
    .some(p => read("dist" + p + "index.html").includes('href="' + s.path + '"'));
  assert(inbound, "Missing case link " + s.path);
}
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
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
  const desc = html.match(/<meta\s+name="description"\s+content="([^"]+)"/)?.[1];
  assert(title && desc && !titles.has(title) && !descriptions.has(desc), "Duplicate or missing metadata " + path);
  titles.add(title);
  descriptions.add(desc);
  assert(!html.includes("<!-- detail-head -->") && !html.includes("<!-- page-jsonld -->"));
  assert(!/윤찬호 감독이 이끄는|만들었고요|윤찬호 감독의 영상 제작사/.test(html));
  assert(!/wwoc|런트립|Tke62smZK34|films\/(run|sea)\.jpg/i.test(html), url);
  assert.equal((html.match(/rel="canonical"/g) || []).length, 1);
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
  if (path === "/") {
    const items = graph.find(x => x["@type"] === "ItemList").itemListElement;
    assert.equal(items.length, 9);
    assert.equal(new Set(items.map(({item}) => item.url)).size, items.length);
    const services = graph.find(x => x["@type"] === "Organization").hasOfferCatalog.itemListElement;
    const sportsUrl = services.find(o => o.itemOffered.name === "스포츠 영상").itemOffered.url;
    assert.equal(sportsUrl, origin + "/work/5fivex/");
    assert(html.split('id="services"')[1].includes('href="/work/5fivex/"'));
    for (const {item} of items) {
      assert(text.includes(item.name), item.name);
      checkLink(item.url, url);
      checkLink(item.image, url);
    }
  }
  const service = servicePages.find(s => s.path === path);
  if (service) {
    assert.equal(title, service.title);
    assert.equal(desc, service.description);
    assert(html.includes("<h1>" + service.service + "</h1>"));
    const data = graph.find(item => item["@type"] === "Service");
    assert.equal(data.url, url);
    assert.equal(data.name, service.service);
    assert.equal(data.provider["@id"], origin + "/#organization");
    assert(text.includes(data.description));
    for (const note of [...service.notes, ...service.questions]) {
      assert(note.every(part => text.includes(part)), path);
    }
    for (const ex of service.examples) assert(html.includes('href="' + ex.url + '"'));
    assert(html.includes('href="mailto:info@930studio.co.kr?subject='));
  }
  const detail = details.find(d => d.path === path);
  if (detail) {
    assert(text.includes(detail.description));
    assert.equal(title, detail.title);
    if (detail.film?.stills) {
      assert(!html.includes("<iframe"));
      assert(html.includes('property="og:type" content="website"'));
      for (const shot of detail.film.stills) assert(html.includes('src="' + shot.src + '"') && html.includes(shot.alt));
    } else if (detail.film) {
      assert(html.includes("https://www.youtube-nocookie.com/embed/" + detail.film.youtube + "?rel=0"));
      assert(html.includes('href="https://www.youtube.com/watch?v=' + detail.film.youtube + '"'));
    } else {
      assert.equal(videos.length, 1);
      assert.equal(videos[0].url, url);
    }
  }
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
  if (detail) stills.add(detail.poster);
  for (const src of stills) sitemap.push(`    <image:image><image:loc>${xml(origin + src)}</image:loc></image:image>`);
  for (const video of videos) {
    const id = video["@id"].split("#")[1];
    const figure = html.split(`<figure id="${id}"`)[1]?.split("</figure>")[0];
    assert(figure?.includes(`poster="${new URL(video.thumbnailUrl).pathname}"`), id);
    assert(figure.includes(`src="${new URL(video.contentUrl).pathname}"`), id);
    assert(text.includes(video.description), id);
    if (video.url !== url) {
      assert.equal(path, "/ai-video/");
      assert(html.includes('href="' + new URL(video.url).pathname + '"'));
      continue;
    }
    assert(!watchSet.has(video.contentUrl), "Duplicate sitemap video");
    watchSet.add(video.contentUrl);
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
assert.equal(watchSet.size, details.filter(d => d.video).length);
assert(!/감독이 이끄는|wwoc|런트립/i.test(read("dist/llms.txt")));
assert(read("dist/work/wwoc/index.html").includes('http-equiv="refresh" content="0;url=/work/5fivex/"'));
assert(!Object.keys(dates).includes("/work/wwoc/"));
for (const crawler of ["Googlebot", "Yeti", "OAI-SearchBot", "ChatGPT-User"]) {
  assert(read("dist/robots.txt").includes("User-agent: " + crawler + "\nAllow: /"), crawler);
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
