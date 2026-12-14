// GitHub Pages는 main 브랜치의 docs/ 폴더를 배포한다.
// dist/ 결과물을 docs/로 옮기고, 공개용 404 페이지를 포함하고 .nojekyll을 만든다.
// docs/assets 안에서 이번 빌드에 없는 예전 번들 파일은 정리한다.
import { cpSync, existsSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const dist = resolve(root, "dist");
const docs = resolve(root, "docs");

if (!existsSync(resolve(dist, "index.html"))) {
  throw new Error("dist/index.html이 없습니다. 먼저 npm run build를 실행하세요.");
}

const keep = new Set(readdirSync(resolve(dist, "assets")));
const docsAssets = resolve(docs, "assets");
if (existsSync(docsAssets)) {
  for (const file of readdirSync(docsAssets)) {
    if (!keep.has(file)) {
      rmSync(resolve(docsAssets, file));
      console.log(`sync-docs: 예전 파일 정리 assets/${file}`);
    }
  }
}

cpSync(dist, docs, { recursive: true });
writeFileSync(resolve(docs, ".nojekyll"), "");
console.log("sync-docs: dist → docs 복사 완료 (404.html, .nojekyll 포함)");
