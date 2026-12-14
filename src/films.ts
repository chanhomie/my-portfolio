import { inuPath } from "./episodes";
import inuImage from "./assets/thumbnail-5.jpeg";

import model from "./assets/bottom-lazy-35.webp";
import shaving from "./assets/bottom-lazy-26.webp";
import gel from "./assets/bottom-lazy-16.webp";

export const lazyStills = [
  { src: model, alt: "레이지 소사이어티 광고에서 면도 후 거울을 보며 턱을 만지는 모델" },
  { src: shaving, alt: "면도기를 쥔 손과 모델의 얼굴을 위에서 촬영한 장면" },
  { src: gel, alt: "푸른 타일을 배경으로 한 시카 셰이빙 젤 2.3 제품 클로즈업" },
].map(shot => ({...shot, width:1280, height:720}));

export const films = {
  tentseoul: {
    path: "/work/tentseoul/", brand: "텐트서울", name: "Salt Save Us", type: "브랜드 필름",
    title: "텐트서울 브랜드 필름 · Salt Save Us",
    description: "텐트서울의 액막이 소금단지를 담은 60초 광고. 같은 자리의 소금단지를 사이에 두고 혼자 보내는 오후와 친구들이 모인 저녁이 교차합니다.",
    youtube: "Pa-B1nnyLiw", poster: "/media/films/gathering.jpg", width: 1920, height: 960,
    alt: "소금단지가 놓인 테이블에 모인 친구들", note: "60초", next: "inuBrand",
  },
  lazy: {
    path: "/work/lazy-society/", brand: "레이지 소사이어티", name: "Lazy Society", type: "제품 광고",
    title: "레이지 소사이어티 제품 광고 · 시카 셰이빙 젤",
    description: "레이지 소사이어티의 시카 셰이빙 젤 2.3 광고. 푸른 타일 앞의 제품과 면도하는 손, 거울을 보며 턱을 만지는 모델을 클로즈업으로 담았습니다.",
    stills: lazyStills, poster: lazyStills[0].src, width: 1280, height: 720,
    alt: lazyStills[0].alt, note: "스틸 3컷", next: "track",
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
export const youtubeLink = (film: Extract<Film, {youtube: string}>) => "https://www.youtube.com/watch?v=" + film.youtube;
export const studioLinks = [
  { service: "브랜드 필름", name: "텐트서울", path: films.tentseoul.path },
  { service: "브랜드 숏드라마", name: "아이누 5부작", path: inuPath },
  { service: "스포츠 영상", name: "5FIVEX 트랙데이", path: films.track.path },
  { service: "공공기관 홍보영상", name: "AI 캐릭터 시리즈 20편", path: "/ai-video/#works" },
];
