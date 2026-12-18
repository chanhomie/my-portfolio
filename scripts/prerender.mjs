// vite build(클라이언트) + vite build --ssr(서버 렌더러) 다음에 실행된다.
// 각 페이지 HTML의 빈 <div id="root"></div>에 실제 화면 HTML을 채워 넣는다.
import { mkdirSync, readFileSync, writeFileSync, unlinkSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const { render, aiVideoJsonLd, homeJsonLd, inuJsonLd, details, detailJsonLd, servicePages, serviceJsonLd } = await import(pathToFileURL(resolve(root, "dist-ssr/entry-server.js")).href);

const detailTemplate = resolve(root,"dist/project.html");
const detailHtml = readFileSync(detailTemplate, "utf8");
const site = "https://" + readFileSync(resolve(root, "dist/CNAME"), "utf8").trim();
const escape = s => s.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
function head(record) {
  const title = escape(record.title);
  const description = escape(record.description);
  const image = new URL(record.poster, site).href;
  const url = new URL(record.path, site).href;
  return `<title>${title}</title>
    <meta name="description" content="${description}" />
    <link rel="canonical" href="${url}" />
    <meta property="og:type" content="${record.service || record.film?.stills ? "website" : "video.other"}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />
    <meta property="og:image" content="${image}" />
    <meta property="og:image:width" content="${record.width}" />
    <meta property="og:image:height" content="${record.height}" />
    <meta property="og:image:alt" content="${escape(record.alt)}" />
    <meta name="twitter:title" content="${title}" />
    <meta name="twitter:description" content="${description}" />
    <meta name="twitter:image" content="${image}" />
    <meta name="twitter:image:alt" content="${escape(record.alt)}" />`;
}

const pages = [
  {
    page: "home",
    file: "dist/index.html",
    mustInclude: ["Salt", "Save Us", "5FIVEX 트랙데이", "URHEY", "아이누 브랜드 숏드라마", "공공기관 AI 캐릭터 시리즈", "제작 분야별 대표작", "공공기관 홍보영상", "265-21-02406"],
    jsonLd: homeJsonLd,
  },
  {
    page: "inu",
    file: "dist/work/inu/index.html",
    mustInclude: ["아이누", "5부작", "공포의 발사탕", "다묘가정의 다이어트 대작전", "YouTube에서 보기"],
    jsonLd: inuJsonLd,
  },
  {
    page: "ai-video",
    file: "dist/ai-video/index.html",
    mustInclude: ["AI 영상 제작", "Kling", "G 공공기관", "Coway 공식 의뢰가 아닌 개인 작업입니다.", "FAQ"],
    jsonLd: aiVideoJsonLd,
  },
  ...servicePages.map(service => ({
    page: service.path, file: "dist" + service.path + "index.html",
    mustInclude: [service.service, service.lead, service.guide, service.featured.label],
    jsonLd: () => serviceJsonLd(service), detail: service,
  })),
  ...details.map(detail => ({
    page: detail.path, file: "dist" + detail.path + "index.html",
    mustInclude: [detail.description, detail.video?.src ?? detail.film.youtube ?? detail.film.poster, "930스튜디오"],
    jsonLd: () => detailJsonLd(detail), detail,
  })),
];

const placeholder = '<div id="root"></div>';

const jsonLdPlaceholder = "<!-- page-jsonld -->";

for (const { page, file, mustInclude, jsonLd, detail } of pages) {
  const path = resolve(root, file);
  mkdirSync(dirname(path), {recursive:true});
  let template = detail ? detailHtml.replace("<!-- detail-head -->", () => head(detail)) : readFileSync(path, "utf8");

  if (jsonLd) {
    if (!template.includes(jsonLdPlaceholder)) {
      throw new Error(`${file}에서 ${jsonLdPlaceholder} 를 찾지 못했습니다.`);
    }
    // </script> 조기 종료를 막기 위해 < 를 이스케이프
    const json = JSON.stringify(jsonLd()).replace(/</g, "\\u003c");
    template = template.replace(jsonLdPlaceholder, () => `<script type="application/ld+json">${json}</script>`);
  }
  if (!template.includes(placeholder)) {
    throw new Error(`${file}에서 ${placeholder} 를 찾지 못했습니다.`);
  }

  const appHtml = render(page);
  const missing = mustInclude.filter((text) => !appHtml.includes(text));
  if (missing.length > 0) {
    throw new Error(`${file} 프리렌더 결과에 빠진 텍스트: ${missing.join(", ")}`);
  }

  writeFileSync(path, template.replace(placeholder, () => `<div id="root">${appHtml}</div>`));
  console.log(`prerender: ${file}에 본문 ${appHtml.length.toLocaleString()}자 삽입`);
}

unlinkSync(detailTemplate);
