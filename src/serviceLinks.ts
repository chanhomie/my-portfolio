// The homepage, project credits and service pages share the same canonical paths.
export const services = {
  content: { service: "콘텐츠 제작", name: "유튜브 · SNS 시리즈", path: "/services/content/" },
  drama: { service: "숏드라마 제작", name: "아이누 5부작", path: "/services/short-drama/" },
  ad: { service: "광고 제작", name: "브랜드 필름 · 제품 광고", path: "/services/advertising/" },
} as const;
export type ServiceKey = keyof typeof services;
export const serviceLinks = Object.values(services);
