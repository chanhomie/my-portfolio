import { inuPath } from "./episodes";
import inuImage from "./assets/thumbnail-5.jpeg";

export const films = {
  tentseoul: {
    path: "/work/tentseoul/", brand: "텐트서울", name: "Salt Save Us", type: "브랜드 필름",
    title: "텐트서울 브랜드 필름 · Salt Save Us",
    description: "텐트서울의 액막이 소금단지를 담은 60초 광고. 같은 자리의 소금단지를 사이에 두고 혼자 보내는 오후와 친구들이 모인 저녁이 교차합니다.",
    youtube: "Pa-B1nnyLiw", poster: "/media/films/gathering.jpg", width: 1920, height: 960,
    alt: "소금단지가 놓인 테이블에 모인 친구들", note: "60초", next: "inuBrand",
  },
  wwoc: {
    path: "/work/wwoc/", brand: "WWOC", name: "Run Trip", type: "스포츠 영상",
    title: "WWOC 양양 런트립 · 러닝 영상",
    description: "지니 코치와 함께한 WWOC 양양 런트립. 해안선을 따라 달리는 러너의 움직임과 위에서 내려다본 양양 바다를 한 편에 담았습니다.",
    youtube: "Tke62smZK34", poster: "/media/films/run.jpg", width: 396, height: 167,
    alt: "양양 해변에서 러닝을 준비하는 지니 코치", note: "강원 양양", next: "track",
  },
  track: {
    path: "/work/5fivex/", brand: "5FIVEX", name: "Track Day", type: "모터스포츠 영상",
    title: "5FIVEX 트랙데이 · 모터스포츠 영상",
    description: "경주에서 열린 타이어 브랜드 5FIVEX의 트랙데이 현장 영상. 코너에 진입하는 차량과 트랙 위로 번지는 타이어 연기를 가까이에서 촬영했습니다.",
    youtube: "Hq6-Px96Lrg", poster: "/media/films/race.jpg", width: 372, height: 168,
    alt: "코너를 통과하는 노란색 드리프트 차량", note: "경북 경주", next: "tentseoul",
  },
  inuBrand: {
    path: "/work/inu-brand-film/", brand: "아이누", name: "반려동물과 나의 다른 시간", type: "브랜드 필름",
    title: "아이누 브랜드 필름 · 반려동물과 나의 다른 시간",
    description: "반려동물 브랜드 아이누의 71초 광고. 교복을 입던 학생이 어른이 될 때까지, 늘 같은 자리에서 가족을 기다리는 반려견의 시간을 따라갑니다.",
    youtube: "IMszBZYmHzA", poster: inuImage, width: 1280, height: 720,
    alt: "거실 방석에서 가족을 기다리는 아이누 브랜드 필름 속 반려견", note: "71초", next: "inu",
  },
} as const;

export type Film = typeof films[keyof typeof films];
export const youtubeLink = (film: Film) => "https://www.youtube.com/watch?v=" + film.youtube;
export const studioLinks = [
  { service: "브랜드 필름", name: "텐트서울", path: films.tentseoul.path },
  { service: "브랜드 숏드라마", name: "아이누 5부작", path: inuPath },
  { service: "스포츠 영상", name: "WWOC 양양 런트립", path: films.wwoc.path },
  { service: "공공기관 홍보영상", name: "AI 캐릭터 시리즈 20편", path: "/ai-video/#works" },
];
