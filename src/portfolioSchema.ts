import { inuPath, inuTitle, inuSummary, episodes } from "./episodes";

const site = "https://930studio.co.kr/";
const page = new URL(inuPath, site).href;
const orgId = site + "#organization";
const org = {
  "@type": "Organization", "@id": orgId, name: "930스튜디오",
  alternateName: ["930studio", "930Studio", "930 스튜디오"], url: site,
  logo: site + "logo-512.png", image: site + "media/films/gathering.jpg",
  founder: { "@type": "Person", name: "윤찬호" },
  description: "930스튜디오는 윤찬호 감독이 이끄는 영상 제작사입니다. 브랜드 필름, 숏드라마, 스포츠 영상과 공공기관 콘텐츠를 만듭니다.",
  email: "info@930studio.co.kr", taxID: "265-21-02406",
  address: { "@type": "PostalAddress", addressLocality: "수원시", addressCountry: "KR" },
  sameAs: ["https://www.youtube.com/@930Studio"],
  hasOfferCatalog: {
    "@type": "OfferCatalog", name: "영상 제작 분야",
    itemListElement: ["브랜드 숏드라마", "AI 캐릭터 시리즈", "브랜드 필름", "공공기관 홍보영상", "유튜브 채널 운영"].map(name => ({
      "@type": "Offer", itemOffered: { "@type": "Service", name, provider: { "@id": orgId } },
    })),
  },
};
const website = {
  "@type": "WebSite", "@id": site + "#website", name: "930스튜디오", url: site,
  inLanguage: "ko-KR", publisher: { "@id": orgId },
};
const webPage = {
  "@type": "WebPage", "@id": site + "#webpage", url: site,
  name: "930스튜디오 — 930 Studio | 브랜드 필름 · 숏드라마 · 스포츠 영상 제작",
  inLanguage: "ko-KR", isPartOf: { "@id": website["@id"] }, about: { "@id": orgId },
  primaryImageOfPage: { "@type": "ImageObject", url: org.image, width: 1920, height: 960 },
};
export function homeJsonLd() {
  return { "@context": "https://schema.org", "@graph": [org, website, {
    ...webPage, hasPart: [{ "@id": page + "#webpage" }, { "@id": site + "ai-video/#webpage" }],
  }] };
}

export function inuJsonLd() {
  return { "@context": "https://schema.org", "@graph": [org, website, {
    ...webPage, primaryImageOfPage: { "@type": "ImageObject", url: site + "media/inu/cover.jpg", width: 1600, height: 900 }, name: inuTitle + " | 930스튜디오", "@id": page + "#webpage", url: page,
    description: inuSummary, breadcrumb: { "@id": page + "#breadcrumb" },
    mainEntity: { "@id": page + "#series" },
  }, {
    "@type": "BreadcrumbList", "@id": page + "#breadcrumb",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "홈", item: site },
      { "@type": "ListItem", position: 2, name: inuTitle, item: page },
    ],
  }, {
    "@type": "CreativeWorkSeries", "@id": page + "#series",
    name: inuTitle, url: page, description: inuSummary, creator: { "@id": orgId },
    hasPart: episodes.map((ep, i) => ({
      "@type": "Episode", episodeNumber: i + 1, name: ep.name, description: ep.lead,
      url: ep.url, image: new URL(ep.image, site).href,
      duration: "PT" + ep.time.replace(":", "M") + "S", creator: { "@id": orgId },
    })),
  }] };
}
