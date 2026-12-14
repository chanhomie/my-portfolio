import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ArrowDown, ChevronLeft, ChevronRight, Pause, Play, X, Images } from "lucide-react";
import { episodes, inuPath } from "./episodes";
import { Header, FooterSection, external } from "./Site";

import bottomLazy16 from "./assets/bottom-lazy-16.webp";
import bottomLazy26 from "./assets/bottom-lazy-26.webp";
import bottomLazy35 from "./assets/bottom-lazy-35.webp";
import bottomUrhey from "./assets/bottom-urhey.webp";
import clientGyeonggiLogo from "./assets/client-gyeonggi-lifelong-learning-center-logo.png";
import clientHwaseongLogo from "./assets/client-hwaseong-special-city-logo.png";
import clientKobacoLogo from "./assets/client-kobaco-logo.png";
import clientLazySocietyLogo from "./assets/client-lazy-society-logo.png";
import clientSiheungCityLogo from "./assets/client-siheung-city-logo.png";
import clientSiheungIndustryLogo from "./assets/client-siheung-industry-promotion-agency-logo.png";
import clientUnarokLogo from "./assets/client-unarok-logo.png";
import clientUrheyLogo from "./assets/client-urhey-logo.png";
import clientXtronLogo from "./assets/client-xtron-logo.png";
import thumbnail5 from "./assets/thumbnail-5.jpeg";
import thumbnail6 from "./assets/thumbnail-6.jpeg";
import thumbnail7Cropped from "./assets/thumbnail-7-cropped.jpeg";
import thumbnail8Cropped from "./assets/thumbnail-8-cropped.jpeg";
import thumbnail9 from "./assets/thumbnail-9.jpeg";

type Still = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

function still(src: string, alt: string, width = 1280, height = 720): Still {
  return { src, alt, width, height };
}

const shots = {
  dog: still(thumbnail5, "아이누 영상에서 거실 방석에 앉아 있는 반려견"),
  city: still(thumbnail6, "화성특례시 홍보영상에서 헤드폰을 쓴 출연자"),
  interview: still(thumbnail7Cropped, "자료 보관실에서 진행한 인터뷰", 480, 204),
  coast: still(thumbnail8Cropped, "바위 해안을 배경으로 한 선글라스 모델", 480, 204),
  salt: still(thumbnail9, "창가에서 SALT SAVE US 제품을 바라보는 모델"),
  razor: still(bottomLazy35, "레이지 소사이어티 광고에서 면도 후 피부를 확인하는 모델"),
  shave: still(bottomLazy26, "면도기를 사용하는 모델의 클로즈업"),
  gel: still(bottomLazy16, "시카 셰이빙 젤 제품 클로즈업"),
  urhey: still(bottomUrhey, "베이지색 배경의 어헤이 헤어 제품"),
  office: still("/media/work/public-main.jpg", "검단구청 앞에서 웃으며 구청을 소개하는 리포터", 1600, 720),
  health: still("/media/work/public-sub.jpg", "검단구보건소를 소개하는 리포터", 1200, 540),
  party: still("/media/work/brand-main.jpg", "텐트서울 SALT SAVE US 제품을 중심으로 친구들이 건배하는 장면", 1600, 800),
  channel: still("/media/work/channel-sub.jpg", "카페에서 카메라를 보며 전시 이야기를 나누는 출연자", 1280, 576),
  bed: still("/media/ai/coway-berex-spec.jpg", "구름 위 모션베드에 누운 모델을 그린 BEREX 개인 작업"),
  pool: still("/media/ai/g-shortform-ep01.jpg", "수영장에서 튜브를 잡은 AI 다람쥐 캐릭터", 720, 1280),
};

type ClientLogo = {
  alt: string;
  src: string;
  theme?: "light" | "dark";
};

const clientLogoRows: ClientLogo[][] = [
  [
    { alt: "KOBACO", src: clientKobacoLogo },
    { alt: "경기도교육청평생학습관", src: clientGyeonggiLogo },
    { alt: "화성특례시", src: clientHwaseongLogo },
    { alt: "시흥시", src: clientSiheungCityLogo },
    { alt: "시흥산업진흥원", src: clientSiheungIndustryLogo },
  ],
  [
    { alt: "Lazy Society", src: clientLazySocietyLogo },
    { alt: "유엔한국협회", src: clientUnarokLogo },
    { alt: "URHEY", src: clientUrheyLogo },
    { alt: "XTRON", src: clientXtronLogo, theme: "dark" },
  ],
];

const categories = ["전체", "숏드라마", "AI 영상", "브랜드 필름", "공공기관"] as const;
type Category = typeof categories[number];
type Project = {
  title: string; tags: Category[]; summary: string;
  cover: Still[]; url?: string; action?: string;
  gallery?: Still[];
};

const projects: Project[] = [
  {
    title: "아이누 브랜드 숏드라마", tags: ["숏드라마"],
    summary: "반려동물의 식사 고민을 다룬 로맨스, 공포, 코미디",
    cover: [still(episodes[2].image, episodes[2].alt, 1120, 630)],
    url: inuPath, action: "5부작 보기",
  },
  {
    title: "공공기관 AI 캐릭터 시리즈", tags: ["AI 영상", "공공기관"],
    summary: "다람쥐의 여행과 직장인의 하루를 각 10편씩 담은 숏폼",
    cover: [shots.pool, still("/media/ai/g-daily-ep10.jpg", "밤에 강변을 달리는 캐릭터", 720, 1280),
      still("/media/ai/g-shortform-ep04.jpg", "곤돌라를 탄 다람쥐", 720, 1280)],
    url: "/ai-video/#works", action: "20편 중 6편 보기",
  },
  {
    title: "텐트서울  ·  SALT SAVE US", tags: ["브랜드 필름"],
    summary: "한자리에 놓인 액막이 소금단지를 중심으로 달라지는 하루의 풍경",
    cover: [shots.party], gallery: [shots.party, shots.salt],
    url: "https://www.youtube.com/watch?v=Pa-B1nnyLiw", action: "YouTube에서 보기",
  },
  {
    title: "레이지 소사이어티", tags: ["브랜드 필름"],
    summary: "면도날이 닿는 순간부터 손끝으로 피부를 확인하기까지",
    cover: [shots.razor], gallery: [shots.razor, shots.shave, shots.gel],
  },
  {
    title: "검단구청과 검단구보건소", tags: ["공공기관"],
    summary: "리포터와 함께 둘러보는 구청과 보건소",
    cover: [shots.office], gallery: [shots.office, shots.health],
  },
  {
    title: "코웨이 BEREX 모션베드", tags: ["AI 영상"],
    summary: "구름 위 침대를 상상한 30초 AI 광고 · 개인 작업",
    cover: [shots.bed], url: "/ai-video/#coway-berex-spec", action: "개인 작업 보기",
  },
  {
    title: "아이누 브랜드 필름", tags: ["브랜드 필름"],
    summary: "반려동물과 나에게 다르게 흐르는 시간",
    cover: [shots.dog], url: "https://www.youtube.com/watch?v=IMszBZYmHzA", action: "YouTube에서 보기",
  },
  {
    title: "화성특례시 홍보영상", tags: ["공공기관"],
    summary: "헤드폰을 쓴 주인공의 시선으로 만나는 화성특례시",
    cover: [shots.city],
  },
];

function Hero() {
  const reel = useRef<HTMLVideoElement>(null);
  const progress = useRef<HTMLSpanElement>(null);
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState(false);
  useEffect(() => {
    const video = reel.current!;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const preference = () => {
      if (motion.matches) video.pause();
      else void video.play().catch(() => {});
    };
    preference();
    motion.addEventListener("change", preference);
    return () => motion.removeEventListener("change", preference);
  }, []);

  return (
    <section className="hero">
      <video className="reel" aria-hidden="true" ref={reel} poster="/media/inu/cover.jpg"
        src="/media/inu/reel.mp4" preload="none" muted loop playsInline
        onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)} onError={() => setError(true)}
        onTimeUpdate={({ currentTarget: v }) => {
          if (progress.current && v.duration) progress.current.style.transform = 'scaleX(' + v.currentTime / v.duration + ')';
        }} />
      <Header home />
      <div className="hero-copy wrap">
        <p className="eyebrow">930studio &nbsp; / &nbsp; Video Production</p>
        <h1>다음 화가 <br />궁금한 광고<span>.</span></h1>
        <p className="lead">브랜드 숏드라마와 AI 캐릭터 시리즈를 만드는<br className="phone-break" /> 영상 제작사, 930스튜디오</p>
        <a className="primary" href={inuPath}><Play size={16} fill="currentColor" />아이누 5부작 보기</a>
      </div>
      <div className="hero-base wrap">
        <a href="#projects"><ArrowDown strokeWidth={1.7} size={18} /> Work</a>
        <div className="reel-info">
          <span>아이누 &nbsp; / &nbsp; 브랜드 숏드라마</span>
          {!error && <>
            <span className="track" aria-hidden="true"><span ref={progress} /></span>
            <button className="circle" aria-label={playing ? "배경 영상 일시 정지" : "배경 영상 재생"} onClick={() => {
              const v = reel.current!;
              if (v.paused) void v.play().catch(() => setError(true));
              else v.pause();
            }}>{playing ? <Pause size={14} fill="currentColor" /> : <Play size={14} fill="currentColor" />}</button>
          </>}
        </div>
      </div>
    </section>
  );
}

function Gallery({ project, close }: { project: Project; close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const slides = project.gallery ?? project.cover;
  const move = (delta: number) => setIndex(i => (i + delta + slides.length) % slides.length);
  useEffect(() => {
    const el = dialog.current!;
    el.showModal();
    return () => el.close();
  }, []);
  return (
    <dialog className="gallery" ref={dialog} aria-labelledby="gallery-name"
      onCancel={close} onClick={e => { if (e.target === dialog.current) close(); }}
      onKeyDown={e => {
        if (e.key === "ArrowLeft") move(-1);
        if (e.key === "ArrowRight") move(1);
      }}>
      <div>
        <div className="gallery-head">
          <h2 id="gallery-name">{project.title}</h2>
          <button className="circle" onClick={close} aria-label="닫기"><X size={20} /></button>
        </div>
        <img {...slides[index]} />
        <div className="gallery-info">
          <p aria-live="polite">{slides[index].alt}</p>
          {slides.length > 1 && <div>
            <button aria-label="이전 사진" className="circle" onClick={() => move(-1)}><ChevronLeft /></button>
            <span>{index + 1} / {slides.length}</span>
            <button aria-label="다음 사진" className="circle" onClick={() => move(1)}><ChevronRight /></button>
          </div>}
        </div>
      </div>
    </dialog>
  );
}

function Work() {
  const [category, setCategory] = useState<Category>("전체");
  const [current, setCurrent] = useState<Project>();
  const filtered = projects.filter(p => category === "전체" || p.tags.includes(category));
  return (
    <section className="work wrap" id="projects" aria-labelledby="works-heading">
      <div className="work-head" id="work">
        <h2 className="display" id="works-heading">Work<sup aria-live="polite">{String(filtered.length).padStart(2,"0")}</sup></h2>
        <div role="group" aria-label="작업 종류" className="filters">
          {categories.map(c => (
            <button key={c} aria-pressed={category === c} onClick={() => setCategory(c)}>{c}</button>
          ))}
        </div>
      </div>
      <div className="project-grid">
        {filtered.map(project => {
          const label = project.action ?? "스틸컷 보기";
          const card = <>
            <div className="cover">
              {project.cover.map(s => <img key={s.src} {...s} loading="lazy" />)}
              <span className="action">{project.url ? <Play size={12} fill="currentColor" /> : <Images size={15} />}{label}</span>
            </div>
            <div className="project-caption">
              <div>
                <h3>{project.title}</h3>
                <p className="dim">{project.summary}</p>
              </div>
              <ArrowUpRight strokeWidth={1.6} />
            </div>
          </>;
          return <article key={project.title}>
            {project.url
              ? <a href={project.url} {...(project.url.startsWith("https:") ? external : {})}>{card}</a>
              : <button type="button" aria-haspopup="dialog" onClick={() => setCurrent(project)}>{card}</button>}
            {project.url && project.gallery &&
              <button className="extra-gallery circle" aria-label={project.title + " 스틸컷 보기"}
                aria-haspopup="dialog" onClick={() => setCurrent(project)}><Images size={18} /></button>}
          </article>;
        })}
      </div>
      {current && <Gallery project={current} close={() => setCurrent(undefined)} />}
    </section>
  );
}

const services = [
  ["브랜드 숏드라마", "제품을 쓰는 사람의 고민에서 출발해 대본을 쓰고, 회차마다 다른 사건을 만듭니다."],
  ["AI 캐릭터 시리즈", "캐릭터의 표정과 목소리를 정하고, 여러 편에 걸쳐 같은 주인공의 이야기를 이어갑니다."],
  ["브랜드 필름 · 공공기관 홍보영상", "제품을 사용하는 순간이나 시민이 서비스를 만나는 현장을 직접 촬영합니다."],
  ["유튜브 채널 운영", "정기 코너 기획부터 출연자 섭외, 촬영과 편집, 업로드와 성과 분석까지 맡습니다."],
];

function Studio() {
  return (
    <section className="studio" id="about">
      <div className="studio-body wrap">
        <div>
          <h2 className="display">Studio</h2>
          <p className="studio-note">930스튜디오는 광고에 담을 이야기를 먼저 찾습니다. 기획부터 촬영과 편집까지, 영상을 만드는 사람이 직접 소통합니다.</p>
          <p className="about-copy">사료 광고가 왜 공포물일까요?</p>
          <p className="dim">강아지가 발을 핥는 소리도 한밤중에 들으면 섬뜩할 수 있죠. 아이누 2화에서는 소리의 정체를 숨기고, 불안해지는 주인공의 표정을 따라갔습니다.</p>
          <a className="story-link" href={episodes[1].url} {...external}>공포의 발사탕 보기 <ArrowUpRight size={18} /></a>
        </div>
        <div id="services">
          <h3 className="eyebrow">Services</h3>
          {services.map(([title, body]) => <div key={title}>
            <h4>{title}</h4><p className="dim">{body}</p>
          </div>)}
        </div>
      </div>
      <div className="strip">{[shots.interview, shots.coast, shots.channel, shots.urhey].map(s => <img loading="lazy" key={s.src} {...s} />)}</div>
      <div className="wrap clients" id="clients">
        <h3 className="eyebrow">Clients</h3>
        <div>{clientLogoRows.flat().map(logo => <img key={logo.alt} loading="lazy" className={logo.theme ?? ""} src={logo.src} alt={logo.alt} />)}</div>
      </div>
    </section>
  );
}

export default function App() {
  return <><main><Hero /><Work /><Studio /></main><FooterSection /></>;
}
