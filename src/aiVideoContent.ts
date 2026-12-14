// AI 영상 페이지의 문구와 영상 정보.
// 화면(AiVideoPage.tsx)과 구조화 데이터(aiVideoSchema.ts → 빌드 때 JSON-LD로 삽입)가
// 모두 이 파일을 읽으므로, 여기만 고치면 둘이 같이 바뀐다.
// 작업을 추가할 때: 영상은 public/media/ai/에 넣고 아래 목록에 항목을 더한다.

export const aiLead =
  "930스튜디오는 Kling·Seedance로 생성한 AI 영상에 실사 촬영과 합성을 더해 홍보·광고 영상을 만듭니다. 캐릭터 설계부터 장면 생성, ElevenLabs 보이스, Magnific 업스케일, 편집까지 제작자가 직접 맡습니다.";

// 홈 About 배지와 같은 모양으로 보이는 도구 배지
export const aiBadges: { label: string; detail: string; color: string }[] = [
  { label: "Kling", detail: "generate", color: "#FFD400" },
  { label: "Seedance", detail: "generate", color: "#58C9F5" },
  { label: "ElevenLabs", detail: "voice", color: "#F25F3A" },
  { label: "Magnific", detail: "upscale", color: "#D7E2EA" },
  { label: "Live-action", detail: "composite", color: "#FFD400" },
];

// 홈페이지에 영상을 올린 날짜 (VideoObject.uploadDate)
export const aiVideoUploadDate = "2026-12-14";

export type AiVideo = {
  id: string;
  title: string;
  description: string;
  src: string;
  poster: string;
  width: number;
  height: number;
  duration: string; // ISO 8601
};

const travelVideos: AiVideo[] = [
  {
    id: "g-shortform-ep01",
    title: "EP.01 수영장·스쿠버·등대",
    description: "다람쥐가 수영장에서 물놀이를 하고 스쿠버 다이빙을 즐긴 뒤 바닷가 등대를 찾습니다.",
    src: "/media/ai/g-shortform-ep01.mp4",
    poster: "/media/ai/g-shortform-ep01.jpg",
    width: 720,
    height: 1280,
    duration: "PT1M2S",
  },
  {
    id: "g-shortform-ep04",
    title: "EP.04 유럽풍 마을 여행",
    description: "밀짚모자를 쓴 다람쥐가 유럽풍 마을에서 사진을 찍고 곤돌라를 탑니다.",
    src: "/media/ai/g-shortform-ep04.mp4",
    poster: "/media/ai/g-shortform-ep04.jpg",
    width: 720,
    height: 1280,
    duration: "PT1M13S",
  },
  {
    id: "g-shortform-ep06",
    title: "EP.06 레일바이크·짚라인·야시장",
    description: "다람쥐가 호숫가에서 레일바이크와 짚라인을 타고 야시장에서 불꽃놀이를 봅니다.",
    src: "/media/ai/g-shortform-ep06.mp4",
    poster: "/media/ai/g-shortform-ep06.jpg",
    width: 720,
    height: 1280,
    duration: "PT1M8S",
  },
];

const dailyVideos: AiVideo[] = [
  {
    id: "g-daily-ep02",
    title: "EP.02 퇴근 후 회식",
    description: "퇴근한 직장인들이 고깃집에 모여 보낸 저녁을 짧은 애니메이션으로 담았습니다.",
    src: "/media/ai/g-daily-ep02.mp4",
    poster: "/media/ai/g-daily-ep02.jpg",
    width: 720,
    height: 1280,
    duration: "PT41S",
  },
  {
    id: "g-daily-ep08",
    title: "EP.08 킥보드 타는 날",
    description: "공유 킥보드 한 대를 먼저 차지하려는 사람들의 달리기를 레이스처럼 연출했습니다.",
    src: "/media/ai/g-daily-ep08.mp4",
    poster: "/media/ai/g-daily-ep08.jpg",
    width: 720,
    height: 1280,
    duration: "PT52S",
  },
  {
    id: "g-daily-ep10",
    title: "EP.10 강변 야간 러닝",
    description: "헤드폰을 쓰고 강변을 달리던 주인공이 가로등에 모여든 날벌레와 한바탕 소동을 벌입니다.",
    src: "/media/ai/g-daily-ep10.mp4",
    poster: "/media/ai/g-daily-ep10.jpg",
    width: 720,
    height: 1280,
    duration: "PT52S",
  },
];

export const publicSeries = {
  number: "01",
  category: "Government",
  name: "AI Character Series",
  label: "G 공공기관",
  title: "AI 캐릭터 숏폼 시리즈 2종",
  summary:
    "G 공공기관의 의뢰로 두 캐릭터의 세로형 숏폼 시리즈를 각 10편씩, 총 20편 만들었습니다. 아래에서 시리즈별로 3편씩 볼 수 있습니다. 캐릭터 디자인 보드와 기준을 먼저 만들고, 이미지 생성 후 영상화(Image-to-Video)하는 방식으로 매 편 같은 캐릭터를 유지했습니다.",
  meta: [
    ["형식", "세로형 숏폼(9:16) · 공개 영상 6편 기준 41초~1분 13초"],
    ["분량", "20편 (캐릭터 2종 × 10편)"],
    ["작업 범위", "기획 · 캐릭터 설계 · AI 생성 · 편집"],
  ] as [string, string][],
  groups: [
    {
      label: "Character 01",
      title: "지역 명소 여행 시리즈 · 10편",
      description: "직장인처럼 출근하던 다람쥐 캐릭터가 지역 명소로 떠나는 실사풍 시리즈입니다.",
      videos: travelVideos,
    },
    {
      label: "Character 02",
      title: "동네 일상 시리즈 · 10편",
      description: "말랑한 얼굴의 캐릭터가 출퇴근, 회식, 킥보드, 야간 러닝 같은 하루를 보내는 일러스트풍 시리즈입니다.",
      videos: dailyVideos,
    },
  ],
  videos: [...travelVideos, ...dailyVideos],
};

export const personalWork = {
  number: "02",
  category: "Personal",
  name: "BEREX Motion Bed",
  label: "개인 작업",
  title: "Coway BEREX 스마트 모션베드 AI 광고",
  notice: "Coway 공식 의뢰가 아닌 개인 작업입니다.",
  summary:
    "'우리 몸은 곡선인데 침대는 왜 일자일까'라는 질문으로 시작하는 30초 가로형 광고입니다. AI로 만든 인물과 공간 장면을 Magnific으로 업스케일하고 편집으로 이었습니다.",
  video: {
    id: "coway-berex-spec",
    title: "Coway BEREX 스마트 모션베드 AI 광고 (개인 작업)",
    description: "Coway BEREX 스마트 모션베드를 소재로 한 30초 AI 광고. Coway 공식 의뢰가 아닌 930스튜디오의 개인 작업입니다.",
    src: "/media/ai/coway-berex-spec.mp4",
    poster: "/media/ai/coway-berex-spec.jpg",
    width: 1280,
    height: 720,
    duration: "PT30S",
  } as AiVideo,
};

export const aiProcess: [title: string, body: string][] = [
  ["Planning & Character", "메시지와 스토리보드를 정리하고, 캐릭터와 화면 톤의 기준을 먼저 세웁니다."],
  ["AI Generation", "Kling과 Seedance로 장면을 만들고 Image-to-Video로 움직임을 입힙니다."],
  ["Live-action Composite", "필요한 장면은 Sony FX6·FX3로 직접 촬영해 AI 장면과 합성합니다."],
  ["Voice & Sound", "ElevenLabs로 내레이션과 캐릭터 보이스를 만듭니다."],
  ["Upscale & Edit", "Magnific으로 화질과 디테일을 끌어올리고 편집과 색보정으로 마무리합니다."],
];

export const aiFaq: [question: string, answer: string][] = [
  [
    "AI 영상 제작에 어떤 도구를 쓰나요?",
    "장면 생성은 Kling과 Seedance, 보이스는 ElevenLabs, 업스케일은 Magnific을 씁니다. 필요한 장면은 직접 촬영해 합성합니다.",
  ],
  [
    "실사 촬영과 AI 영상을 섞을 수 있나요?",
    "네. Sony FX6·FX3로 촬영한 실사 장면과 AI로 생성한 장면을 합성해 한 편의 영상으로 만듭니다.",
  ],
  [
    "공공기관 홍보영상도 AI로 만들 수 있나요?",
    "네. G 공공기관의 AI 캐릭터 숏폼 시리즈 2종, 총 20편을 제작했고, 1차본과 수정본 단계로 기관 피드백을 반영해 제작했습니다.",
  ],
  [
    "여러 편에서 같은 캐릭터를 유지할 수 있나요?",
    "캐릭터 디자인 보드와 기준을 먼저 정하고 이미지 기반으로 영상화해, 캐릭터 2종을 각 10편 동안 같은 모습으로 유지했습니다.",
  ],
  [
    "AI 영상 제작 견적을 받으려면 무엇을 준비해야 하나요?",
    "영상의 용도와 게시 채널, 편수, 편당 길이, 납품 희망일을 알려주세요. 기존 캐릭터 자료나 촬영본이 있다면 실사 촬영과 AI 생성이 각각 얼마나 필요한지 판단하는 데 도움이 됩니다.",
  ],
  [
    "AI 영상 제작 문의는 어떻게 하나요?",
    "info@930studio.co.kr로 영상 용도와 길이, 일정을 보내주시면 제작자가 직접 답변드립니다.",
  ],
];
