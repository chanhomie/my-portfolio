import {
  motion,
  useScroll,
  useTransform,
  type MotionStyle,
} from "framer-motion";
import { ArrowUpRight, ExternalLink, Mail, Play } from "lucide-react";
import {
  useEffect,
  useMemo,
  useRef,
  type CSSProperties,
  type ReactNode,
} from "react";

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
import heroCamera from "./assets/hero-camera-transparent.webp";
import thumbnail5 from "./assets/thumbnail-5.jpeg";
import thumbnail6 from "./assets/thumbnail-6.jpeg";
import thumbnail7Cropped from "./assets/thumbnail-7-cropped.jpeg";
import thumbnail8Cropped from "./assets/thumbnail-8-cropped.jpeg";
import thumbnail9 from "./assets/thumbnail-9.jpeg";

const contactHref = "mailto:info@930studio.co.kr";
const studioUrl = "https://930studio.co.kr";
const youtubeUrl = "https://www.youtube.com/@930Studio";
const aiVideoPath = "/ai-video/";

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
  dinner: still("/media/ai/g-daily-ep02.jpg", "퇴근 후 회식 장소에 도착한 일러스트 캐릭터", 720, 1280),
};

type ClientLogo = {
  alt: string;
  src: string;
  theme?: "light" | "dark";
};

const topMarqueeImages = [shots.city, shots.interview, shots.coast, shots.salt, shots.dog];
const bottomMarqueeImages = [shots.razor, shots.shave, shots.gel, shots.urhey];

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

const aboutBadges = [
  {
    label: "KOBACO",
    detail: "origin",
    color: "#FFD400",
    className:
      "top-[8%] left-[4%] sm:left-[6%] md:left-[8%]",
    fade: { delay: 0.1, x: -80 },
  },
  {
    label: "SUWON",
    detail: "local",
    color: "#58C9F5",
    className:
      "bottom-[10%] left-[5%] sm:left-[8%] md:left-[12%]",
    fade: { delay: 0.25, x: -80 },
  },
  {
    label: "Cinematography",
    detail: "visual",
    color: "#F25F3A",
    className:
      "top-[8%] right-[4%] sm:right-[6%] md:right-[8%]",
    fade: { delay: 0.15, x: 80 },
  },
  {
    label: "DIRECT",
    detail: "producer",
    color: "#D7E2EA",
    className:
      "bottom-[10%] right-[5%] sm:right-[8%] md:right-[12%]",
    fade: { delay: 0.3, x: 80 },
  },
];

const services = [
  {
    number: "01",
    name: "Public Video",
    description:
      "기관의 목적과 핵심 메시지를 분석해 지자체와 공공기관에 맞는 영상 방향을 기획하고 촬영부터 편집까지 직접 수행합니다.",
  },
  {
    number: "02",
    name: "Branded Film",
    description:
      "브랜드가 말해야 할 가치와 고객이 반응할 매력 포인트를 찾아 스토리 중심의 브랜드 필름과 숏폼 콘텐츠로 제작합니다.",
  },
  {
    number: "03",
    name: "YouTube Operation",
    description:
      "채널 기획, 섭외, 촬영, 편집, 업로드 관리와 성과 리포팅까지 유튜브 운영에 필요한 제작 흐름을 함께 설계합니다.",
  },
  {
    number: "04",
    name: "Studio Production",
    description:
      "Sony FX6, FX3, 조명, 드론, 짐벌 등 현장형 제작 인프라를 바탕으로 프로젝트에 맞는 촬영 솔루션을 제공합니다.",
  },
  {
    number: "05",
    name: "Direct Communication",
    description:
      "실제 촬영과 편집을 맡는 제작자가 담당자로 직접 소통해 빠른 대응, 유연한 맞춤 기획, 신속한 납품을 만듭니다.",
  },
  {
    number: "06",
    name: "AI Video",
    description:
      "Kling·Seedance로 만든 AI 영상에 실사 촬영과 합성을 더하고, ElevenLabs 보이스와 Magnific 업스케일로 마무리해 홍보·광고 영상을 제작합니다.",
    href: aiVideoPath,
    linkLabel: "AI 영상 작업 보기",
  },
];

const projects: {
  number: string;
  name: string;
  category: string;
  images: [Still, Still, Still];
  href?: string;
  mixed?: boolean; // 가로 스틸 1장(images[0]) + 세로 스틸들을 같은 높이로 나란히
}[] = [
  {
    number: "01",
    name: "Public Communication",
    category: "Government",
    images: [shots.interview, shots.health, shots.office],
  },
  {
    number: "02",
    name: "Brand Focus Stories",
    category: "Branded",
    images: [shots.urhey, shots.salt, shots.party],
  },
  {
    number: "03",
    name: "Channel Momentum",
    category: "YouTube",
    images: [shots.dog, shots.city, shots.channel],
  },
  {
    number: "04",
    name: "AI Visual Stories",
    category: "AI",
    images: [shots.bed, shots.pool, shots.dinner],
    href: aiVideoPath,
    mixed: true,
  },
];

type FadeInProps = {
  as?: keyof JSX.IntrinsicElements;
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  x?: number;
  y?: number;
  style?: CSSProperties;
  id?: string;
};

function FadeIn({
  as = "div",
  children,
  className,
  delay = 0,
  duration = 0.7,
  x = 0,
  y = 30,
  style,
  id,
}: FadeInProps) {
  const MotionComponent = useMemo(
    () => motion.create(as) as React.ElementType,
    [as],
  );

  return (
    <MotionComponent
      id={id}
      className={`reveal ${className ?? ""}`}
      style={style}
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "50px", amount: 0 }}
      transition={{ duration, delay, ease: [0.25, 0.1, 0.25, 1] }}
    >
      {children}
    </MotionComponent>
  );
}

type MagnetProps = {
  children: ReactNode;
  padding?: number;
  strength?: number;
  activeTransition?: string;
  inactiveTransition?: string;
  className?: string;
};

function Magnet({
  children,
  padding = 150,
  strength = 3,
  activeTransition = "transform 0.3s ease-out",
  inactiveTransition = "transform 0.6s ease-in-out",
  className,
}: MagnetProps) {
  const ref = useRef<HTMLDivElement>(null);
  const activeRef = useRef(false);

  useEffect(() => {
    let frame = 0;
    const element = ref.current;

    if (!element || window.matchMedia("(pointer: coarse), (prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }

    element.style.transition = inactiveTransition;

    const handleMouseMove = (event: MouseEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = element.getBoundingClientRect();
        const isActive =
          event.clientX >= rect.left - padding &&
          event.clientX <= rect.right + padding &&
          event.clientY >= rect.top - padding &&
          event.clientY <= rect.bottom + padding;

        if (!isActive) {
          if (activeRef.current) {
            element.style.transition = inactiveTransition;
            element.style.transform = "translate3d(0px, 0px, 0px)";
            activeRef.current = false;
          }
          return;
        }

        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const x = (event.clientX - centerX) / strength;
        const y = (event.clientY - centerY) / strength;

        if (!activeRef.current) {
          element.style.transition = activeTransition;
          activeRef.current = true;
        }

        element.style.transform = `translate3d(${x}px, ${y}px, 0px)`;
      });
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [activeTransition, inactiveTransition, padding, strength]);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        transform: "translate3d(0px, 0px, 0px)",
        transition: inactiveTransition,
        willChange: "transform",
      }}
    >
      {children}
    </div>
  );
}

type ContactButtonProps = {
  href: string;
  icon: ReactNode;
  label: string;
  variant: "email" | "work";
};

function ContactButton({
  href,
  icon,
  label,
  variant,
}: ContactButtonProps) {
  const baseClass =
    "group inline-flex min-h-[50px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full px-8 py-3.5 text-[0.72rem] font-semibold uppercase tracking-widest transition duration-200 sm:min-h-[56px] sm:px-10 sm:py-4 sm:text-sm md:min-h-[62px] md:px-12 md:py-[1.05rem] md:text-base";
  const variantClass =
    variant === "email"
      ? "text-white outline outline-2 outline-offset-[-3px] outline-white hover:brightness-110"
      : "border-2 border-[#FEE500] bg-[#FEE500] text-[#191919] shadow-[0_12px_34px_rgba(254,229,0,0.2)] hover:bg-[#ffe933]";
  const content = (
    <>
      <span aria-hidden="true" className="flex h-4 w-4 items-center justify-center sm:h-5 sm:w-5">
        {icon}
      </span>
      <span className="whitespace-nowrap">{label}</span>
      {variant === "email" ? (
        <ArrowUpRight
          aria-hidden="true"
          className="hidden h-4 w-4 transition duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:block sm:h-5 sm:w-5"
        />
      ) : null}
    </>
  );

  return (
    <a
      className={`${baseClass} ${variantClass}`}
      href={href}
      rel={href.startsWith("http") ? "noreferrer" : undefined}
      target={href.startsWith("http") ? "_blank" : undefined}
      style={
        variant === "email"
          ? {
              background:
                "linear-gradient(123deg, #031B52 7%, #0057B8 38%, #F25F3A 72%, #FFD400 100%)",
              boxShadow:
                "0px 4px 4px rgba(0, 87, 184, 0.25), 4px 4px 12px rgba(255, 212, 0, 0.28) inset",
            }
          : undefined
      }
    >
      {content}
    </a>
  );
}

function ContactButtons({ className = "", showWork = false }: { className?: string; showWork?: boolean }) {
  return (
    <div className={`flex w-full flex-col items-stretch gap-2 sm:w-auto sm:flex-row sm:items-center sm:gap-3 ${className}`}>
      <ContactButton
        href={contactHref}
        icon={<Mail className="h-4 w-4 sm:h-5 sm:w-5" />}
        label="CONTACT E-mail"
        variant="email"
      />
      {showWork && (
        <ContactButton
          href={aiVideoPath}
          icon={<Play className="h-4 w-4 fill-current" />}
          label="AI 영상 보기"
          variant="work"
        />
      )}
    </div>
  );
}

function LiveProjectButton({ href = youtubeUrl }: { href?: string }) {
  const external = href.startsWith("http");

  return (
    <a
      href={href}
      aria-label={external ? "930스튜디오 유튜브 채널에서 작업 보기" : "AI 영상 제작 사례 보기"}
      rel={external ? "noreferrer" : undefined}
      target={external ? "_blank" : undefined}
      className="group inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#D7E2EA] px-6 py-2.5 text-xs font-medium uppercase tracking-widest text-[#D7E2EA] transition duration-200 hover:bg-[#D7E2EA]/10 sm:px-10 sm:py-3.5 sm:text-base"
    >
      <span>{external ? "YouTube" : "AI 영상 7편 보기"}</span>
      <ExternalLink
        aria-hidden="true"
        className="h-4 w-4 transition duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      />
    </a>
  );
}

function HeroSection() {
  const navItems = [
    { label: "About", href: "#about" },
    { label: "Service", href: "#services" },
    { label: "Work", href: "#projects" },
    { label: "Contact", href: contactHref },
  ];

  return (
    <section className="relative flex h-[100svh] min-h-[640px] flex-col overflow-visible bg-transparent">
      <FadeIn
        as="nav"
        className="relative z-30 flex justify-between px-6 pt-6 text-sm font-medium uppercase tracking-wider text-[#D7E2EA] md:px-10 md:pt-8 md:text-lg lg:text-[1.4rem]"
        delay={0}
        y={-20}
      >
        {navItems.map((item) => (
          <a
            className="transition-opacity duration-200 hover:opacity-70"
            href={item.href}
            key={item.label}
          >
            {item.label}
          </a>
        ))}
      </FadeIn>

      <div className="relative z-0 mt-6 w-full overflow-hidden sm:mt-4 md:-mt-5">
        <FadeIn delay={0.15} y={40}>
          <h1 className="hero-heading w-full whitespace-nowrap text-center text-[15vw] font-black uppercase leading-none tracking-tight sm:text-[15.5vw]">
            930Studio
          </h1>
        </FadeIn>
      </div>

      <div className="hero-camera isolate absolute left-1/2 top-1/2 z-10 w-[min(110vw,420px)] -translate-x-1/2 -translate-y-1/2 sm:top-[57%] sm:w-[min(78vw,70svh,820px)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 z-0 h-[72%] w-[112%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(0,87,184,0.34)_0%,rgba(88,201,245,0.18)_32%,rgba(242,95,58,0.16)_54%,transparent_76%)] blur-3xl sm:h-[78%] sm:w-[118%]"
        />
        <FadeIn className="relative z-10" delay={0.6} y={30}>
          <Magnet
            activeTransition="transform 0.3s ease-out"
            inactiveTransition="transform 0.6s ease-in-out"
            padding={90}
            strength={10}
          >
            <img
              loading="eager"
              alt="930스튜디오 영상 제작을 상징하는 시네마 카메라"
              className="w-full select-none object-contain drop-shadow-[0_36px_95px_rgba(0,87,184,0.42)]"
              draggable="false"
              height={992}
              src={heroCamera}
              width={1586}
            />
          </Magnet>
        </FadeIn>
      </div>

      <div className="relative z-20 mt-auto flex flex-col items-center justify-end gap-5 px-6 pb-7 text-center lg:flex-row lg:items-end lg:justify-between lg:gap-8 sm:pb-8 lg:text-left md:px-10 md:pb-10">
        <FadeIn delay={0.35} y={20}>
          <p className="max-w-[270px] break-keep text-[clamp(0.72rem,1.25vw,1.35rem)] font-normal uppercase leading-snug tracking-wide text-[#D7E2EA]/85 sm:max-w-[360px] md:max-w-[460px]">
            필요한 메시지를 결과로 만듭니다.
          </p>
          <p className="mt-2 break-keep text-xs font-normal leading-relaxed text-[#D7E2EA] md:text-sm">
            수원 영상 제작사 930스튜디오<br />
            공공기관 홍보영상 · 브랜드 필름 · AI 영상
          </p>
        </FadeIn>
        <FadeIn className="w-full max-w-[360px] sm:w-auto sm:max-w-none" delay={0.5} y={20}>
          <ContactButtons showWork />
        </FadeIn>
      </div>
    </section>
  );
}

function MarqueeSection() {
  return (
    <section aria-label="제작 영상 스틸" className="relative overflow-x-clip pb-10 pt-24 sm:pt-32 md:pt-40">
      {[topMarqueeImages, bottomMarqueeImages].map((images, row) => (
        <div key={row} className="film-strip mb-2 last:mb-0 sm:mb-3" tabIndex={0}>
          {[0, 1].map((copy) => (
            <div key={copy} aria-hidden={copy === 1} className="film-loop flex shrink-0 gap-2 pr-2 sm:gap-3 sm:pr-3">
              {images.map((image) => (
                <img
                  key={image.src}
                  alt={copy === 0 ? image.alt : ""}
                  className="h-auto w-[max(210px,25vw)] max-w-none flex-none rounded-xl bg-black object-cover sm:rounded-2xl"
                  width={image.width}
                  height={image.height}
                  loading="lazy"
                  decoding="async"
                  src={image.src}
                  style={{ aspectRatio: "16 / 9" }}
                />
              ))}
            </div>
          ))}
        </div>
      ))}
    </section>
  );
}

function AboutSection() {
  return (
    <section
      id="about"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#0C0C0C] px-5 py-20 sm:px-8 md:px-10"
    >
      {aboutBadges.map((badge) => (
        <FadeIn
          className={`pointer-events-none absolute z-0 ${badge.className}`}
          delay={badge.fade.delay}
          duration={0.9}
          key={badge.label}
          x={badge.fade.x}
          y={0}
        >
          <div
            className="rounded-full border bg-[#0C0C0C]/70 px-4 py-2 text-xs font-black uppercase leading-none tracking-widest shadow-[0_0_40px_rgba(215,226,234,0.08)] backdrop-blur sm:px-6 sm:py-3 sm:text-base md:text-xl"
            style={{
              borderColor: badge.color,
              color: badge.color,
            }}
          >
            <span>{badge.label}</span>
            <span className="ml-2 font-light text-[#D7E2EA]/60">
              {badge.detail}
            </span>
          </div>
        </FadeIn>
      ))}

      <div className="relative z-10 flex flex-col items-center">
        <div className="flex flex-col items-center gap-10 sm:gap-14 md:gap-16">
          <FadeIn delay={0} y={40}>
            <h2 className="hero-heading text-center text-[clamp(3rem,12vw,160px)] font-black uppercase leading-none tracking-tight">
              About 930
            </h2>
          </FadeIn>
          <FadeIn>
            <p className="max-w-[680px] break-keep px-2 text-center text-[clamp(1rem,1.8vw,1.3rem)] font-medium leading-relaxed text-[#D7E2EA]">
              930스튜디오는 KOBACO에서 시작한 수원 영상 제작팀입니다.
              지자체와 공공기관의 홍보영상, 브랜드 필름과 숏폼, AI 영상을 만들고 유튜브 채널을 운영합니다.
              기획부터 촬영과 편집까지 제작자가 직접 소통합니다.
            </p>
          </FadeIn>
        </div>
        <FadeIn className="mt-9 w-full max-w-[360px] sm:mt-11 sm:max-w-none md:mt-12" delay={0.25} y={20}>
          <ContactButtons showWork />
        </FadeIn>
      </div>
    </section>
  );
}

function ClientsSection() {
  return (
    <section id="clients" className="relative bg-[#0C0C0C] px-5 pb-24 pt-4 sm:px-8 sm:pb-28 md:px-10 md:pb-36">
      <FadeIn className="pb-10 text-center" y={24}>
        <h2 className="text-sm font-medium uppercase tracking-[0.35em] text-[#FFD400]">Partner Clients</h2>
      </FadeIn>
      <div className="mx-auto flex max-w-7xl flex-wrap justify-center gap-2 sm:gap-3">
        {clientLogoRows.flat().map((logo) => (
          <div
            key={logo.alt}
            className={`flex h-[78px] w-[calc(50%-4px)] items-center justify-center rounded-xl border px-3 sm:h-24 sm:w-[calc(33.333%-8px)] sm:rounded-2xl lg:h-32 lg:w-[calc(20%-10px)] lg:px-5 ${
              logo.theme === "dark" ? "border-[#D7E2EA]/15 bg-[#111820]" : "border-white/10 bg-[#F7FAF4]"
            }`}
          >
            <img alt={logo.alt} className="max-h-[42px] w-auto max-w-full object-contain lg:max-h-[68px]" loading="lazy" decoding="async" src={logo.src} />
          </div>
        ))}
      </div>
    </section>
  );
}

function ServicesSection() {
  return (
    <section
      id="services"
      className="relative bg-white px-5 py-20 text-[#0C0C0C] sm:rounded-t-[50px] sm:px-8 sm:py-24 md:rounded-t-[60px] md:px-10 md:py-32 rounded-t-[40px]"
    >
      <FadeIn y={40}>
        <h2 className="mb-16 text-center text-[clamp(3rem,12vw,160px)] font-black uppercase leading-none tracking-tight sm:mb-20 md:mb-28">
          Services
        </h2>
      </FadeIn>

      <div className="mx-auto max-w-5xl">
        {services.map((service, index) => (
          <FadeIn delay={index * 0.1} key={service.number} y={30}>
            <article className="grid grid-cols-[auto_1fr] items-center gap-5 border-t border-[rgba(12,12,12,0.15)] py-8 last:border-b sm:gap-8 sm:py-10 md:gap-12 md:py-12">
              <span className="text-[clamp(3rem,10vw,140px)] font-black leading-none text-[#0C0C0C]">
                {service.number}
              </span>
              <div>
                <h3 className="text-[clamp(1rem,2.2vw,2.1rem)] font-medium uppercase leading-tight">
                  {service.name}
                </h3>
                <p className="mt-3 max-w-2xl text-[clamp(0.85rem,1.6vw,1.25rem)] font-light leading-relaxed opacity-75">
                  {service.description}
                </p>
                {"href" in service && service.href ? (
                  <a
                    className="group mt-5 inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#0C0C0C] px-5 py-2 text-xs font-medium uppercase tracking-widest transition duration-200 hover:bg-[#0C0C0C] hover:text-white sm:px-7 sm:py-2.5 sm:text-sm"
                    href={service.href}
                  >
                    {service.linkLabel}
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-4 w-4 transition duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </a>
                ) : null}
              </div>
            </article>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}

function ProjectsSection() {
  return (
    <section
      id="projects"
      className="relative z-10 -mt-10 rounded-t-[40px] bg-[#0C0C0C] px-5 py-20 sm:-mt-12 sm:rounded-t-[50px] sm:px-8 sm:py-24 md:-mt-14 md:rounded-t-[60px] md:px-10 md:py-32"
    >
      <FadeIn y={40}>
        <h2 className="hero-heading mb-16 text-center text-[clamp(3rem,12vw,160px)] font-black uppercase leading-none tracking-tight sm:mb-20 md:mb-28">
          Work
        </h2>
      </FadeIn>

      <div className="mx-auto max-w-7xl">
        {projects.map((project, index) => (
          <ProjectCard
            index={index}
            key={project.number}
            project={project}
            totalCards={projects.length}
          />
        ))}
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  index,
  totalCards,
}: {
  project: (typeof projects)[number];
  index: number;
  totalCards: number;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "start start"],
  });
  const targetScale = 1 - (totalCards - 1 - index) * 0.03;
  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale]);
  const cardStyle = {
    "--card-offset": `${index * 28}px`,
    scale,
  } as MotionStyle & Record<"--card-offset", string>;

  return (
    <div ref={containerRef} className="mb-10 last:mb-0 lg:min-h-[85vh]">
      <motion.article
        className="lg:sticky overflow-hidden rounded-[40px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 text-[#D7E2EA] sm:rounded-[50px] sm:p-6 lg:top-[calc(3rem+var(--card-offset))] md:rounded-[60px] md:p-8"
        style={cardStyle}
      >
        <div className="mb-5 grid items-end gap-4 sm:mb-6 md:mb-8 lg:grid-cols-[auto_0.8fr_1fr_auto] lg:gap-6">
          <span className="text-[clamp(3rem,10vw,140px)] font-black leading-[0.8] text-[#D7E2EA]">
            {project.number}
          </span>
          <p className="text-sm font-medium uppercase tracking-widest opacity-70 sm:text-base">
            {project.category}
          </p>
          <h3 className="break-keep text-[clamp(1.35rem,3.5vw,3.5rem)] font-black uppercase leading-none tracking-tight">
            {project.name}
          </h3>
          <LiveProjectButton href={project.href} />
        </div>

        <div className={project.mixed ? "still-grid still-grid-ai" : "still-grid"}>
          {project.images.map((image) => (
            <img
              key={image.src}
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              loading="lazy"
              decoding="async"
            />
          ))}
        </div>
      </motion.article>
    </div>
  );
}

function FooterSection() {
  const details: [label: string, value: string, href?: string][] = [
    ["Company", "930studio"],
    ["Business No.", "265-21-02406"],
    ["Contact", "info@930studio.co.kr", contactHref],
    ["Homepage", "930studio.co.kr", `${studioUrl}/`],
    ["YouTube", "youtube.com/@930Studio", youtubeUrl],
  ];

  return (
    <footer className="bg-[#0C0C0C] px-5 pb-10 pt-16 text-[#D7E2EA] sm:px-8 md:px-10 md:pb-14 md:pt-24">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 border-t border-[#D7E2EA]/20 pt-8 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.35em] text-[#FFD400]">
            Contents Creative Team
          </p>
          <h2 className="mt-4 text-[clamp(2.75rem,8vw,7rem)] font-black uppercase leading-none tracking-tight">
            930studio
          </h2>
        </div>

        <dl className="grid gap-x-10 gap-y-4 text-sm sm:grid-cols-2 lg:min-w-[520px] md:text-base">
          {details.map(([label, value, href]) => (
            <div className="break-keep" key={label}>
              <dt className="font-medium uppercase tracking-widest text-[#D7E2EA]/45">
                {label}
              </dt>
              <dd className="mt-1 font-medium text-[#D7E2EA]">
                {href ? (
                  <a
                    className="transition-opacity duration-200 hover:opacity-70"
                    href={href}
                    rel={href.startsWith("http") ? "noreferrer" : undefined}
                    target={href.startsWith(youtubeUrl) ? "_blank" : undefined}
                  >
                    {value}
                  </a>
                ) : (
                  value
                )}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </footer>
  );
}

function IntroSection() {
  return (
    <div className="relative overflow-hidden bg-[#0C0C0C]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-[linear-gradient(180deg,#0C0C0C_0%,rgba(12,12,12,0.86)_32%,rgba(5,25,40,0.34)_54%,rgba(6,22,34,0.26)_70%,#0C0C0C_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[34vh] z-0 h-[190vh] w-[240vw] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(0,87,184,0.1)_0%,rgba(88,201,245,0.06)_42%,rgba(242,95,58,0.045)_64%,rgba(12,12,12,0)_92%)] blur-[96px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[72vh] z-0 h-[62vh] bg-[linear-gradient(180deg,rgba(7,26,40,0)_0%,rgba(7,26,40,0.2)_38%,rgba(7,26,40,0.2)_62%,rgba(7,26,40,0)_100%)] blur-2xl"
      />
      <div className="relative z-10">
        <HeroSection />
        <MarqueeSection />
      </div>
    </div>
  );
}

function App() {
  return (
    <main className="min-h-screen overflow-x-clip bg-[#0C0C0C] font-kanit">
      <IntroSection />
      <AboutSection />
      <ClientsSection />
      <ServicesSection />
      <ProjectsSection />
      <FooterSection />
    </main>
  );
}

export { ContactButtons, FadeIn, FooterSection, aiVideoPath, contactHref, studioUrl, youtubeUrl };
export default App;
