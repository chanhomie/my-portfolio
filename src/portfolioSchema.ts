import type { ServicePageData } from "./serviceContent";
import { projects } from "./App";
import { films, studioLinks, youtubeLink } from "./films";
import { type Detail } from "./projectContent";
import { videoObject } from "./aiVideoSchema";
import { inuPath, inuTitle, inuSummary, episodes } from "./episodes";

const site = "https://930studio.co.kr/";
const page = new URL(inuPath, site).href;
const orgId = site + "#organization";
const org = {
  "@type": "Organization", "@id": orgId, name: "930스튜디오",
  alternateName: ["930 Studio", "930studio", "930 스튜디오"], url: site,
  logo: site + "logo-512.png", image: site + "media/films/gathering.jpg",
  description: "930스튜디오는 브랜드와 공공기관의 영상 콘텐츠를 기획하고 촬영·편집합니다. 아이누 숏드라마 5부작, 텐트서울 광고, AI 애니메이션 20편의 제작 사례와 견적 기준을 확인하세요.",
  email: "info@930studio.co.kr", taxID: "265-21-02406",
  address: { "@type": "PostalAddress", addressLocality: "수원시", addressCountry: "KR" },
  sameAs: ["https://www.youtube.com/@930Studio"],
  hasOfferCatalog: {
    "@type": "OfferCatalog", name: "영상 제작 분야",
    itemListElement: studioLinks.map(({ service: name, path }) => ({
      "@type": "Offer", itemOffered: { "@type": "Service", ...(path.startsWith("/work/") ? {} : { "@id": new URL(path,site).href + "#service" }), name, url: new URL(path, site).href, provider: { "@id": orgId } },
    })),
  },
};
const website = {
  "@type": "WebSite", "@id": site + "#website", name: "930스튜디오", url: site,
  inLanguage: "ko-KR", publisher: { "@id": orgId },
};
const webPage = {
  "@type": "WebPage", "@id": site + "#webpage", url: site,
  name: "930스튜디오 | 콘텐츠·숏드라마·광고 제작사",
  inLanguage: "ko-KR", isPartOf: { "@id": website["@id"] }, about: { "@id": orgId },
  primaryImageOfPage: { "@type": "ImageObject", url: org.image, width: 1920, height: 960 },
};
export function homeJsonLd() {
  return { "@context": "https://schema.org", "@graph": [org, website, {
    ...webPage, description: org.description, mainEntity: { "@id": site + "#projects" },
    hasPart: [...studioLinks.filter(s => s.path.startsWith("/services/")).map(s => s.path), inuPath, "/ai-video/", ...Object.values(films).map(f => f.path)]
      .map(url => ({ "@id": new URL(url, site).href + "#webpage" })),
  }, {
    "@type": "ItemList", "@id": site + "#projects", name: "Selected Work",
    numberOfItems: projects.length,
    itemListElement: projects.map((p, i) => ({
      "@type": "ListItem", position: i + 1, item: {
        "@type": "CreativeWork", name: p.title, genre: p.kind,
        url: new URL(p.url || "#project-" + (i + 1), site).href,
        image: new URL(p.cover[0].src, site).href, creator: { "@id": orgId },
      },
    })),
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

export function detailJsonLd(detail: Detail) {
  const url = new URL(detail.path,site).href;
  const image = new URL(detail.poster,site).href;
  const crumbs = [{ name: "홈", item: site }];
  if (detail.video) crumbs.push({ name: "AI 영상 제작", item: site + "ai-video/" });
  crumbs.push({name: detail.video?.title ?? detail.film!.title, item: url});
  const main = detail.video ? videoObject(detail.video) : {
    "@type": "CreativeWork", "@id": url + "#film", url,
    name: detail.film.title, genre: detail.film.type, description: detail.description,
    creator: { "@id": orgId },
    ...("youtube" in detail.film ? { image, sameAs: youtubeLink(detail.film) } : {
      image: detail.film.stills.map(shot => ({ "@type": "ImageObject", url: new URL(shot.src,site).href, caption: shot.alt })),
    }),
    mainEntityOfPage: { "@id": url + "#webpage" },
  };
  return { "@context": "https://schema.org", "@graph": [org, website, {
    ...webPage, "@id": url + "#webpage", name: detail.title, url, description: detail.description,
    primaryImageOfPage: { "@type":"ImageObject", url:image, width:detail.width, height:detail.height },
    breadcrumb: { "@id": url + "#breadcrumb" }, mainEntity: { "@id": main["@id"] },
  }, {
    "@type": "BreadcrumbList", "@id": url + "#breadcrumb",
    itemListElement: crumbs.map((crumb, i) => ({ "@type": "ListItem", position: i+1, ...crumb })),
  }, main] };
}

export function serviceJsonLd(s: ServicePageData) {
  const url = new URL(s.path, site).href;
  const id = url + "#service";
  const image = { "@type": "ImageObject", url: new URL(s.poster, site).href, width: s.width, height: s.height };
  return { "@context": "https://schema.org", "@graph": [
    org, website, {
      ...webPage, "@id": url + "#webpage", url, name: s.title, description: s.description,
      primaryImageOfPage: image, breadcrumb: { "@id": url + "#breadcrumb" },
      mainEntity: { "@id": id }, hasPart: { "@id": url + "#faq" },
      mentions: s.examples.map(example => ({ "@type": "CreativeWork", name: example.name,
        url: new URL(example.url, site).href, image: new URL(example.images[0].src, site).href,
        creator: { "@id": orgId } })),
    }, {
      "@type": "FAQPage", "@id": url + "#faq",
      mainEntity: s.questions.map(([name, text]) => ({
        "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text },
      })),
    }, {
      "@type": "Service", "@id": id, name: s.service, serviceType: s.service,
      url, description: s.lead, image, provider: { "@id": orgId },
      availableChannel: { "@type": "ServiceChannel", serviceUrl: url + "#contact" },
    }, {
      "@type": "BreadcrumbList", "@id": url + "#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "홈", item: site },
        { "@type": "ListItem", position: 2, name: s.service, item: url },
      ],
    },
  ] };
}
