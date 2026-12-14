import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronDown, ChevronLeft, ChevronRight, Pause, Play, X, Images, ArrowLeft, ArrowRight } from "lucide-react";
import { episodes, inuPath } from "./episodes";
import { films, studioLinks, youtubeLink } from "./films";
import { Header, FooterSection, external } from "./Site";

import bottomLazy16 from "./assets/bottom-lazy-16.webp";
import bottomLazy26 from "./assets/bottom-lazy-26.webp";
import bottomLazy35 from "./assets/bottom-lazy-35.webp";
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
  razor: still(bottomLazy35, "레이지 소사이어티 광고에서 면도 후 피부를 확인하는 모델"),
  shave: still(bottomLazy26, "면도기를 사용하는 모델의 클로즈업"),
  gel: still(bottomLazy16, "시카 셰이빙 젤 제품 클로즈업"),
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

const categories = ["전체", "숏드라마", "브랜드 필름", "스포츠", "공공기관", "AI 영상"] as const;
type Category = typeof categories[number];
type Project = {
  title: string;
  kind: string;
  tags: Category[];
  url?: string;
  cover: Still[];
  gallery?: Still[];
  alternate?: Still;
};
const salt = still("/media/films/gathering.jpg", "SALT SAVE US 소금단지를 앞에 두고 건배하는 사람들", 1920,960);
const sunshine = still("/media/films/sun.jpg","햇살이 비치는 거실과 소금단지",1920,960);
const portrait = still("/media/films/salt.jpg","해 질 무렵 소금단지를 바라보는 모델",1920,960);
const tent: Project = {
  title: "Tentseoul — Salt Save Us", kind: "텐트서울 · 브랜드 필름", tags: ["브랜드 필름"],
  cover: [salt], alternate: sunshine, gallery: [salt, portrait, sunshine],
  url: films.tentseoul.path,
};
const inu: Project = {
  title: "아이누 브랜드 숏드라마", kind: "INU · 5부작", tags: ["숏드라마"],
  cover: [still(episodes[2].image,episodes[2].alt,1120,630)],
  alternate: still(episodes[3].image,episodes[3].alt,1120,630), url: inuPath,
};
const lazy: Project = {
  title: "Lazy Society", kind: "레이지 소사이어티 · 제품 광고", tags: ["브랜드 필름"],
  cover: [shots.razor], gallery: [shots.razor, shots.shave, shots.gel], alternate: shots.shave,
};
export const projects: Project[] = [
  inu, lazy,
  {
    title: "WWOC — Run Trip", kind: "양양 런트립 · 스포츠", tags: ["스포츠"],
    cover: [still("/media/films/run.jpg","양양 해변에서 달리기를 준비하는 지니 코치",396,167)],
    alternate: still("/media/films/sea.jpg","하늘에서 본 양양 해안선",400,167),
    url: films.wwoc.path,
  },
  tent,
  {
    title: "반려동물과 나의 다른 시간", kind: "아이누 · 브랜드 필름", tags: ["브랜드 필름"],
    cover: [shots.dog], url: films.inuBrand.path,
  },
  {
    title: "5FIVEX — Track Day", kind: "트랙데이 · 모터스포츠", tags: ["스포츠"],
    cover: [still("/media/films/race.jpg","트랙에서 코너를 도는 노란색 경주차",372,168)],
    alternate: still("/media/films/race2.jpg","연기를 일으키는 두 대의 경주차",404,168),
    url: films.track.path,
  },
  {
    title: "공공기관 AI 캐릭터 시리즈", kind: "캐릭터 2종 · 20편 중 6편 공개", tags: ["공공기관","AI 영상"],
    cover: [shots.pool, still("/media/ai/g-daily-ep10.jpg","강변에서 달리는 캐릭터",720,1280),
      still("/media/ai/g-shortform-ep04.jpg","다람쥐 캐릭터의 여행",720,1280)],
    url: "/ai-video/#works",
  },
  {
    title: "화성특례시", kind: "공공기관 · 도시 홍보", tags: ["공공기관"], cover: [shots.city],
  },
  {
    title: "BEREX — Motion Bed", kind: "AI 광고 · 개인 작업", tags: ["AI 영상"], cover: [shots.bed],
    url: "/ai-video/#coway-berex-spec",
  },
];

type Feature = {
  project: Project; first: string; last: string; meta: string; action: string;
  poster: string; video?: string;
};
const features: Feature[] = [
  { project: tent, first: "Salt", last: "Save Us", meta: "Tentseoul  /  Brand Film", action: "본편 보기",
    poster: salt.src, video: "/media/films/salt.mp4" },
  { project: inu, first: "INU", last: "Series", meta: "아이누  /  숏드라마 5부작", action: "전편 보기",
    poster: "/media/inu/cover.jpg", video: "/media/inu/reel.mp4" },
  { project: lazy, first: "Lazy", last: "Society", meta: "Lazy Society  /  Commercial", action: "스틸컷 보기",
    poster: shots.razor.src },
];

type OpenGallery = (p: Project) => void;
function Hero({ show }: { show: OpenGallery }) {
  const [selected, select] = useState(0);
  const [paused, pause] = useState(false);
  const [inView, setInView] = useState(true);
  const [stillMode, setStillMode] = useState(false);
  const video = useRef<HTMLVideoElement>(null);
  const stage = useRef<HTMLElement>(null);
  const progress = useRef<HTMLSpanElement>(null);
  const touch = useRef<[number,number]>();
  const elapsed = useRef(0);
  const feature = features[selected];
  const pick = (n: number) => {
    elapsed.current = 0;
    setStillMode(false);
    select((n + features.length) % features.length);
  };
  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    function preference() { pause(reduce.matches); }
    preference();
    reduce.addEventListener("change", preference);
    const observer = new IntersectionObserver(entries => setInView(entries[0].isIntersecting), { threshold: 0.12 });
    observer.observe(stage.current!);
    return () => { observer.disconnect(); reduce.removeEventListener("change", preference); };
  }, []);
  useEffect(() => {
    const el = video.current;
    if (paused || !inView) { el?.pause(); return; }
    if (el && !stillMode) {
      let active = true;
      void el.play().catch(() => { if (active) setStillMode(true); });
      return () => { active = false; };
    }
    let last = performance.now();
    const clock = window.setInterval(() => {
      const now = performance.now();
      if (!document.hidden) elapsed.current += now - last;
      last = now;
      if (progress.current) progress.current.style.transform = "scaleX(" + Math.min(elapsed.current / 6500,1) + ")";
      if (elapsed.current >= 6500) pick(selected + 1);
    },80);
    return () => window.clearInterval(clock);
  }, [selected, paused, inView, stillMode]);
  const primaryUrl = feature.project === tent ? youtubeLink(films.tentseoul) : feature.project.url;
  const caption = <>
    <span className="credit">{feature.meta}</span>
    <span className="film-name">{feature.first} <em>{feature.last}</em></span>
    <span className="film-open">{feature.video ? <Play fill="currentColor" size={12}/> : <Images size={16}/>} {feature.action}</span>
  </>;
  return (
    <section className="cinema" ref={stage} aria-label="대표작"
      onKeyDown={e => {
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          e.preventDefault();
          pick(selected + (e.key === "ArrowRight" ? 1 : -1));
        }
      }}
      onTouchStart={e => { const p = e.touches[0]; touch.current = [p.clientX, p.clientY]; }}
      onTouchEnd={e => {
        if (!touch.current) return;
        const p = e.changedTouches[0], dx = p.clientX-touch.current[0], dy = p.clientY-touch.current[1];
        if (Math.abs(dx)>55 && Math.abs(dx)>Math.abs(dy)*1.5) pick(selected + (dx<0 ? 1 : -1));
        touch.current = undefined;
      }}>
      <h1 className="sr-only">930스튜디오 — 브랜드 필름과 숏드라마를 만드는 영상 제작사</h1>
      <div key={selected} className={"screen shot-" + selected}>
        {feature.video && !stillMode
          ? <video ref={video} aria-hidden="true" playsInline muted poster={feature.poster} src={feature.video} preload="none"
              onEnded={() => pick(selected+1)} onError={() => setStillMode(true)}
              onTimeUpdate={({currentTarget: v}) => {
                if (progress.current && v.duration) progress.current.style.transform = "scaleX(" + v.currentTime / v.duration + ")";
              }} />
          : <img src={feature.poster} alt="" />}
      </div>
      <Header home />
      <div className="feature-area wrap">
        <div className="title-area" key={selected}>
          {primaryUrl
            ? <a href={primaryUrl} {...(primaryUrl.startsWith("https:") ? external : {})}>{caption}</a>
            : <button aria-haspopup="dialog" onClick={()=>show(feature.project)}>{caption}</button>}
        </div>
        <div className="selector" role="group" aria-label="대표작 선택">
          <div className="previews">
            {features.map((f,n) =>
              <button key={f.first} onClick={() => { if (n !== selected) pick(n); }}
                aria-label={f.project.title} aria-pressed={selected===n}>
                <img alt="" src={f.poster} />
                {selected===n && <span className="position"><span ref={progress}/></span>}
              </button>)}
          </div>
          <div className="paging">
            <span>0{selected+1} &nbsp;/&nbsp; 0{features.length}</span>
            <button onClick={()=>pick(selected-1)} aria-label="이전 작품"><ArrowLeft /></button>
            <button onClick={()=>pause(!paused)} aria-label={paused ? "대표작 재생":"대표작 일시 정지"}>
              {paused ? <Play size={14} fill="currentColor"/> : <Pause size={14} fill="currentColor"/>}
            </button>
            <button onClick={()=>pick(selected+1)} aria-label="다음 작품"><ArrowRight /></button>
          </div>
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

function Work({ show }: { show: OpenGallery }) {
  const [filter,setFilter] = useState<Category>("전체");
  const [list,setList] = useState(false);
  const results = projects.filter(p => filter === "전체" || p.tags.includes(filter));
  return (
    <section className="work wrap" id="projects" aria-labelledby="work-title">
      <div className="work-head" id="work">
        <h2 className="display" id="work-title">Selected <em>Work</em></h2>
        <div className="options">
          <label className="choose">
            <select value={filter} aria-label="작업 분야" onChange={e => setFilter(e.target.value as Category)}>
              {categories.map(c => <option key={c} value={c}>{c==="전체" ? "전체 작품" : c}</option>)}
            </select>
            <ChevronDown size={15}/>
          </label>
          <span className="mode">
            <button aria-pressed={!list} onClick={()=>setList(false)}>Grid</button>
            <button aria-pressed={list} onClick={()=>setList(true)}>List</button>
          </span>
        </div>
      </div>
      <p className="sr-only" role="status">작업 {results.length}개</p>
      <div className={list ? "index-list" : "index-grid" + (filter === "전체" ? " arranged":"")}>
        {results.map((p,i) => {
          const body = <>
            <span className="num">{String(i+1).padStart(2,"0")}</span>
            <span className="work-image">
              {p.cover.map(s => <img key={s.src} {...s} loading="lazy" />)}
              {p.alternate && <img {...p.alternate} alt="" className="alternate" loading="lazy" />}
              <span className="hover-label">{!p.url ? "스틸컷 보기" : p.url.startsWith("https:") ? "Play film ↗" : "View project →"}</span>
            </span>
            <span className="title">{p.title}</span>
            <span className="type">{p.kind}</span>
            <span className="format">{p.url ? <ArrowUpRight/> : <Images/>}</span>
          </>;
          return <article className="entry" id={"project-" + (projects.indexOf(p) + 1)} key={p.title}>
            {p.url ? <a className="open-project" href={p.url} {...(p.url.startsWith("https:") ? external : {})}>{body}</a>
              : <button className="open-project" aria-haspopup="dialog" onClick={()=>show(p)}>{body}</button>}
            {p.gallery && p.url && <button className="more-stills" aria-label={p.title+" 스틸컷 보기"}
              aria-haspopup="dialog" onClick={()=>show(p)}><Images size={18} /></button>}
          </article>;
        })}
      </div>
    </section>
  );
}

function Studio() {
  return (
    <section className="studio" id="about">
      <div className="wrap">
        <div className="bio">
          <div className="studio-name">
            <h2 className="display"><em>Studio</em></h2>
            <p>930스튜디오</p>
            <p>기획 · 연출 · 촬영 · 편집</p>
          </div>
          <nav id="services" aria-label="제작 분야별 대표작">
            {studioLinks.map(({ service, name, path }) => (
              <a href={path} key={service}>
                <span>{service}</span><span>{name}</span><ArrowUpRight aria-hidden="true" />
              </a>
            ))}
          </nav>
        </div>
        <div className="clients" id="clients">
          <h3>Selected Clients</h3>
          <div>{clientLogoRows.flat().map(logo => <img key={logo.alt} loading="lazy" className={logo.theme ?? ""} src={logo.src} alt={logo.alt} />)}</div>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  const [current,setCurrent] = useState<Project>();
  return <>
    <main><Hero show={setCurrent}/><Work show={setCurrent}/><Studio/></main>
    <FooterSection/>
    {current && <Gallery project={current} close={()=>setCurrent(undefined)}/>}
  </>;
}
