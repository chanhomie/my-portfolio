import { episodes, inuPath } from "./episodes";
import { films, lazyStills } from "./films";
import { publicSeries } from "./aiVideoContent";
import { watchPath } from "./projectContent";
import { services, type ServiceKey } from "./serviceLinks";

type Example = {
  name: string;
  caption: string;
  url: string;
  images: {src: string; alt: string}[];
};
type Guide = {
  title: string;
  description: string;
  poster: string;
  alt: string;
  width: number;
  height: number;
  format: string;
  lead: string;
  examples: Example[];
  guide: string;
  notes: [string, string][];
  questions: [string, string][];
  brief: string[];
};

const [travel, daily] = publicSeries.groups;
const entries: Record<ServiceKey, Guide> = {
  content: {
    title: "콘텐츠 제작 | 유튜브 시리즈·SNS 숏폼 제작사 930스튜디오",
    description: "브랜드와 공공기관의 유튜브·SNS 콘텐츠를 기획하고 제작합니다. 캐릭터 두 종으로 20편을 만든 사례와 회차 구성, 촬영·편집 견적 기준을 확인하세요.",
    poster: "/og-ai-video.jpg", alt: "930스튜디오의 AI 영상 제작 사례", width: 1200, height: 630,
    format: "YouTube & Social",
    lead: "930스튜디오는 브랜드 유튜브와 공공기관 SNS에 연재할 영상을 만듭니다. 여행지마다 주인공을 따라가거나, 직장인의 하루에서 매번 다른 소동을 찾습니다.",
    examples: [
      {
        name: "지역 명소 여행", caption: "AI 애니메이션 · 10편 중 3편 공개", url: "/ai-video/#travel",
        images: travel.videos.map(v => ({src: v.poster, alt: v.description})),
      },
      {
        name: "동네 일상", caption: "AI 애니메이션 · 10편 중 3편 공개", url: "/ai-video/#daily",
        images: daily.videos.map(v => ({src: v.poster, alt: v.description})),
      },
      {
        name: "아이누", caption: "유튜브 실사 숏드라마 · 5부작", url: inuPath,
        images: [{src: episodes[2].image, alt: episodes[2].alt}],
      },
    ],
    guide: "캐릭터 둘로 20편을 만든 방법",
    notes: [
      ["여행 편은 장소마다 할 일을 정했습니다", "다람쥐가 수영장에선 튜브를 끼고, 유럽풍 마을에선 셀카봉을 들고, 호수에선 짚라인을 탑니다. 어디를 가느냐에 따라 행동이 달라지는 구성으로 열 편을 만들었습니다."],
      ["일상 편은 작은 사건으로 시작했습니다", "퇴근 후 회식, 한 대 남은 공유 킥보드, 강변의 날벌레가 각각 한 편의 소재입니다. 킥보드 편에선 평범한 출근길에 신호등과 레이싱 헬멧이 등장합니다."],
      ["회차가 바뀌어도 지킬 기준을 잡았습니다", "두 시리즈는 실사풍과 일러스트풍으로 나눴습니다. 캐릭터마다 외형을 정리한 기준 이미지를 먼저 만들고, 매회 이 이미지를 바탕으로 동작을 생성해 편집했습니다."],
    ],
    questions: [
      ["유튜브 본편과 세로 숏폼을 같이 만들려면요?", "본편에서 따로 쓸 장면을 촬영 전에 고릅니다. 가로 화면에서 멀리 떨어져 있는 두 사람을 세로로 담기 어렵다면 인물별 컷을 추가로 촬영하는 방식입니다."],
      ["시리즈 견적은 무엇에 따라 달라지나요?", "전체 편수 외에 회차당 촬영 장소, 출연진, 그래픽 분량이 중요합니다. 같은 장소에서 여러 편을 찍을 수 있는지, 매회 새 장면을 생성해야 하는지도 함께 확인합니다."],
      ["첫 기획 회의에는 무엇을 준비하나요?", "운영 중인 채널 주소와 시청자, 다음 달에 꼭 다룰 소재 하나를 보내주세요. 예를 들어 관광지 세 곳을 한 편에 묶을지, 장소별로 세 편을 만들지부터 정할 수 있습니다."],
    ],
    brief: ["채널 주소와 주요 시청자", "주제와 희망 편수", "업로드 주기와 첫 공개일"],
  },
  drama: {
    title: "숏드라마 제작 | 브랜드 웹드라마 기획·촬영과 아이누 5부작 | 930스튜디오",
    description: "브랜드 숏드라마 제작사 930스튜디오의 아이누 5부작을 살펴보세요. 반려인의 일상을 로맨스·공포·코미디로 나눈 기획과 대본, 캐스팅, 촬영 견적 기준을 소개합니다.",
    poster: "/media/inu/cover.jpg", alt: episodes[0].alt, width: 1600, height: 900,
    format: "Branded Series",
    lead: "930스튜디오는 브랜드 고객이 겪는 일을 짧은 드라마로 만듭니다. 아이누에선 반려동물이 밥을 먹는 모습으로 로맨스를, 한밤중에 발을 핥는 소리로 공포물을 찍었습니다.",
    examples: episodes.slice(0,3).map((e,i) => ({
      name: e.name, caption: ["로맨스","공포","코미디"][i] + " · EP. " + e.number + " · " + e.time,
      url: inuPath + "#ep" + e.number, images: [{src: e.image, alt: e.alt}],
    })),
    guide: "한 브랜드로 다섯 편을 기획할 때",
    notes: [
      ["시청자가 알아보는 상황을 찾습니다", "아이누의 출발점은 사료를 앞에 두고도 먹지 않는 고양이였습니다. 매일 밥그릇을 들여다보는 집사라면 빈 그릇 하나에도 기뻐할 수 있으니까요."],
      ["회차마다 다른 질문을 남깁니다", "2화에서는 밤마다 들리는 소리의 정체를 쫓고, 3화에서는 밥그릇을 싹 비운 이유를 찾습니다. 5화는 고양이를 다이어트시키다 집사의 살이 빠지는 이야기입니다."],
      ["제품이 등장하는 순간을 대본에 표시합니다", "제품명이 대사로 필요할지, 인물이 쓰는 장면으로 충분할지 정합니다. 브랜드가 확인할 표현과 배우의 동선, 제품이 보이는 컷을 같은 대본에서 점검합니다."],
    ],
    questions: [
      ["몇 분짜리로 제작하는 게 좋을까요?", "아이누 다섯 편은 2분 39초에서 5분 53초 사이입니다. 갈등 하나를 한 장면에서 풀 수 있는지, 반전을 위해 앞 장면이 더 필요한지 따져 회차별 길이를 정합니다."],
      ["대본이 없어도 의뢰할 수 있나요?", "제품을 쓰는 사람이 자주 하는 말이나 실제 문의 한 가지로 시작할 수 있습니다. 누구에게 어떤 장면을 보여줄지 정한 뒤 회차별 줄거리와 대사를 씁니다."],
      ["숏드라마 제작비는 어떻게 산정하나요?", "배역 수와 출연 계약 범위, 장소와 촬영 일수, 소품과 후반 작업을 나눠 봅니다. 같은 배우와 장소가 여러 편에 나오면 촬영일을 묶을 수 있는지 먼저 확인합니다."],
    ],
    brief: ["브랜드와 주요 고객", "원하는 장르와 편수", "대본·출연자 준비 여부", "공개 채널과 일정"],
  },
  ad: {
    title: "광고 제작 | 제품 광고 영상·브랜드 필름 제작사 930스튜디오",
    description: "930스튜디오의 영상 광고 제작 사례입니다. 텐트서울 60초 브랜드 필름, 레이지 소사이어티 제품 광고, 아이누 광고를 비교하고 매체별 촬영과 견적 기준을 확인하세요.",
    poster: films.tentseoul.poster, alt: films.tentseoul.alt, width: 1920, height: 960,
    format: "Commercials",
    lead: "930스튜디오는 브랜드 필름과 제품 광고를 기획하고 촬영합니다. 텐트서울 광고에서는 소금단지 뒤로 바뀌는 거실을, 레이지 소사이어티 광고에서는 면도하는 손과 피부를 담았습니다.",
    examples: [
      {name: "텐트서울", caption: "Salt Save Us · 브랜드 필름 60초", url: films.tentseoul.path,
        images: [{src: "/media/films/sun.jpg", alt: "낮의 거실과 소금단지"}, {src: films.tentseoul.poster, alt: films.tentseoul.alt}]},
      {name: "레이지 소사이어티", caption: "시카 셰이빙 젤 · 제품 광고 스틸", url: films.lazy.path, images: [lazyStills[1]]},
      {name: "아이누", caption: "반려동물과 나의 다른 시간 · 71초", url: films.inuBrand.path, images: [{src: films.inuBrand.poster, alt: films.inuBrand.alt}]},
    ],
    guide: "제품에 따라 카메라를 두는 위치",
    notes: [
      ["텐트서울은 같은 자리에", "카메라와 소금단지를 고정했습니다. 한 사람이 있던 오후의 거실이 친구들로 가득 찬 저녁으로 바뀌어도, 단지의 위치와 크기는 그대로입니다."],
      ["레이지 소사이어티는 손 가까이", "푸른 타일 앞 제품, 면도기를 쥔 손, 거울을 보며 턱을 만지는 얼굴을 각각 가까이서 촬영했습니다. 패키지와 사용 동작을 한 컷씩 구분해 보여줍니다."],
      ["아이누는 기다리는 반려견 곁에", "교복을 입은 학생이 어른이 되는 동안 반려견은 같은 자리에서 가족을 기다립니다. 시간의 차이를 보여주는 기준이 되는 장면은 거실 방석 위에 앉은 반려견입니다."],
    ],
    questions: [
      ["브랜드 필름과 제품 광고 중 어느 쪽이 맞을까요?", "사용법이나 제형을 보여줘야 한다면 손과 제품을 가까이 찍는 구성이 좋습니다. 어떤 사람의 하루에 제품이 등장하는지 보여주려면 공간과 인물이 있는 이야기로 시작합니다."],
      ["가로 광고를 세로 광고로도 사용할 수 있나요?", "광고를 집행할 지면과 길이를 먼저 정합니다. 가로본에서 화면 양끝을 쓰는 장면은 세로 화면용으로 별도 구도를 잡고, 로고와 자막 위치도 다시 맞춥니다."],
      ["광고 영상 견적을 받으려면 무엇이 필요한가요?", "제품 링크, 광고를 게재할 매체와 사용 기간, 원하는 길이와 버전 수를 알려주세요. 모델과 장소, 촬영 장비, 미술, 음악 사용 범위에 따라 비용이 달라집니다."],
    ],
    brief: ["제품 링크와 핵심 특징", "게재 매체와 사용 기간", "길이와 화면 비율별 납품 수량", "희망 납품일"],
  },
};
export const servicePages = (Object.keys(entries) as ServiceKey[]).map(key => ({
  ...services[key], ...entries[key], key,
  featured: key === "content" ? {url: watchPath(daily.videos[1]), label: "킥보드 타는 날 보기"}
    : key === "drama" ? {url: inuPath, label: "아이누 5부작 전편 보기"}
    : {url: films.tentseoul.path, label: "텐트서울 60초 본편 보기"},
}));
export type ServicePageData = typeof servicePages[number];
