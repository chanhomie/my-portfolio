// vite build(클라이언트) + vite build --ssr(서버 렌더러) 다음에 실행된다.
// 각 페이지 HTML의 빈 <div id="root"></div>에 실제 화면 HTML을 채워 넣는다.
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const { render, aiVideoJsonLd, homeJsonLd, inuJsonLd } = await import(pathToFileURL(resolve(root, "dist-ssr/entry-server.js")).href);

const pages = [
  {
    page: "home",
    file: "dist/index.html",
    mustInclude: ["Salt", "Save Us", "5FIVEX", "WWOC", "아이누 브랜드 숏드라마", "공공기관 AI 캐릭터 시리즈", "윤찬호 감독", "265-21-02406"],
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
];

const placeholder = '<div id="root"></div>';

const jsonLdPlaceholder = "<!-- page-jsonld -->";

for (const { page, file, mustInclude, jsonLd } of pages) {
  const path = resolve(root, file);
  let template = readFileSync(path, "utf8");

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
