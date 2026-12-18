// AI 영상 페이지의 구조화 데이터(JSON-LD). 화면과 같은 문구(aiVideoContent.ts)에서 만든다.
import { watchPath } from "./projectContent";
import {
  aiFaq,
  aiLead,
  aiVideoUploadDate,
  personalWork,
  publicSeries,
  type AiVideo,
} from "./aiVideoContent";

const site = "https://930studio.co.kr";
const pageUrl = `${site}/ai-video/`;
const orgId = `${site}/#organization`;

export function videoObject(video: AiVideo) {
  const watchUrl = site + watchPath(video);
  return {
    "@type": "VideoObject",
    "@id": watchUrl + "#" + video.id,
    url: watchUrl,
    mainEntityOfPage: { "@id": watchUrl + "#webpage" },
    name: video.id.startsWith("g-") ? `공공기관 AI 캐릭터 숏폼 · ${video.title}` : video.title,
    isPartOf: { "@id": `${pageUrl}#webpage` },
    description: video.description,
    thumbnailUrl: `${site}${video.poster}`,
    contentUrl: `${site}${video.src}`,
    uploadDate: aiVideoUploadDate,
    duration: video.duration,
    width: video.width,
    height: video.height,
    inLanguage: "ko",
    publisher: { "@id": orgId },
  };
}

export function aiVideoJsonLd() {
  const videos = [...publicSeries.videos, personalWork.video];

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": orgId,
        name: "930스튜디오",
        alternateName: "930studio",
        url: `${site}/`,
        logo: `${site}/logo-512.png`,
        email: "info@930studio.co.kr",
        sameAs: ["https://www.youtube.com/@930Studio"],
      },
      {
        "@type": "WebSite",
        "@id": `${site}/#website`,
        name: "930스튜디오",
        url: `${site}/`,
        publisher: { "@id": orgId },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "홈", item: `${site}/` },
          { "@type": "ListItem", position: 2, name: "AI 영상 제작", item: pageUrl },
        ],
      },
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: "AI 영상 제작 | 930스튜디오",
        description: aiLead,
        inLanguage: "ko-KR",
        isPartOf: { "@id": `${site}/#website` },
        breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
        hasPart: { "@id": `${pageUrl}#faq` },
        about: { "@id": `${pageUrl}#service` },
        primaryImageOfPage: { "@type": "ImageObject", url: `${site}/og-ai-video.jpg`, width: 1200, height: 630 },
        video: videos.map(video => ({ "@id": videoObject(video)["@id"] })),
      },
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        name: "AI 애니메이션 제작",
        serviceType: ["AI 애니메이션 제작", "AI 영상 제작"],
        description: aiLead,
        url: pageUrl,
        provider: { "@id": orgId },
        availableChannel: { "@type": "ServiceChannel", serviceUrl: `${pageUrl}#contact` },
      },
      ...videos.map(videoObject),
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: aiFaq.map(([question, answer]) => ({
          "@type": "Question",
          name: question,
          acceptedAnswer: { "@type": "Answer", text: answer },
        })),
      },
    ],
  };
}
