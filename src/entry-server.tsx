import { renderToString } from "react-dom/server";

import AiVideoPage from "./AiVideoPage";
import InuPage from "./InuPage";
export { homeJsonLd, inuJsonLd } from "./portfolioSchema";
import App from "./App";
import DetailPage from "./DetailPage";
export { details } from "./projectContent";
export { servicePages } from "./serviceContent";
export { detailJsonLd, serviceJsonLd } from "./portfolioSchema";

// 빌드 때 한 번 실행되어, 자바스크립트를 실행하지 않는 크롤러(네이버 Yeti, AI 크롤러 등)도
// 본문을 읽을 수 있도록 각 페이지 HTML의 #root 안에 실제 화면과 같은 HTML을 채워 넣는다.
// 브라우저에서는 각 페이지의 hydrateRoot가 기존 본문에 상호작용을 연결한다.
export function render(page: string = "home"): string {
  if (page.startsWith("/")) return renderToString(<DetailPage path={page}/>);
  return renderToString(page === "ai-video" ? <AiVideoPage /> : page === "inu" ? <InuPage /> : <App />);
}

export { aiVideoJsonLd } from "./aiVideoSchema";
