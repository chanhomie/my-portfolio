import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

import { ContactButtons, FadeIn, FooterSection } from "./App";
import {
  aiBadges,
  aiFaq,
  aiLead,
  aiProcess,
  personalWork,
  publicSeries,
  type AiVideo,
} from "./aiVideoContent";

// 홈(App.tsx)과 같은 톤앤매너: 영문 Kanit 헤딩, About식 배지, Work식 카드, Services식 번호 목록

const sectionHeading =
  "hero-heading text-center text-[clamp(2.5rem,9vw,120px)] font-black uppercase leading-none tracking-tight";

function VideoPlayer({ video, className = "" }: { video: AiVideo; className?: string }) {
  return (
    <figure id={video.id} className={`scroll-mt-6 ${className}`}>
      <video
        aria-label={video.title}
        aria-describedby={`${video.id}-caption`}
        className="block h-auto w-full rounded-[20px] bg-black object-contain sm:rounded-[22px] lg:rounded-[32px]"
        style={{ aspectRatio: `${video.width} / ${video.height}` }}
        controls
        height={video.height}
        playsInline
        poster={video.poster}
        preload="none"
        width={video.width}
      >
        <source src={video.src} type="video/mp4" />
      </video>
      <figcaption id={`${video.id}-caption`} className="mt-3 break-keep px-2 text-xs font-medium uppercase tracking-widest text-[#D7E2EA]/60 sm:text-sm">
        {video.title}
        <span className="mt-1 block text-sm font-normal normal-case tracking-normal text-[#D7E2EA]/80">
          {video.description}
        </span>
      </figcaption>
    </figure>
  );
}

function WorkCard({
  number,
  category,
  name,
  label,
  title,
  notice,
  summary,
  children,
}: {
  number: string;
  category: string;
  name: string;
  label: string;
  title: string;
  notice?: string;
  summary: string;
  children: ReactNode;
}) {
  return (
    <FadeIn y={40}>
      <article className="overflow-hidden rounded-[40px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 text-[#D7E2EA] sm:rounded-[50px] sm:p-6 md:rounded-[60px] md:p-8">
        <div className="mb-5 grid items-end gap-4 sm:mb-6 md:mb-8 md:grid-cols-[auto_0.8fr_1fr] md:gap-6">
          <span className="text-[clamp(3rem,10vw,140px)] font-black leading-[0.8]">{number}</span>
          <p className="text-sm font-medium uppercase tracking-widest opacity-70 sm:text-base">{category}</p>
          <h3 className="break-keep text-[clamp(1.35rem,3.5vw,3.5rem)] font-black uppercase leading-none tracking-tight">
            {name}
          </h3>
        </div>
        <div className="mb-6 max-w-3xl px-1 md:mb-8">
          <p className="text-sm font-medium text-[#D7E2EA]">
            <span className="text-[#FFD400]">{label}</span> · {title}
          </p>
          {notice ? <p className="mt-1 text-xs font-medium text-[#D7E2EA]/60 sm:text-sm">{notice}</p> : null}
          <p className="mt-3 break-keep text-[clamp(0.9rem,1.4vw,1.05rem)] font-light leading-relaxed text-[#D7E2EA]/80">
            {summary}
          </p>
        </div>
        {children}
      </article>
    </FadeIn>
  );
}

function AiVideoPage() {
  const navItems = [
    { label: "Home", href: "/" },
    { label: "Work", href: "#works" },
    { label: "Process", href: "#process" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <main className="min-h-screen overflow-x-clip bg-[#0C0C0C] font-kanit text-[#D7E2EA]">
      <header className="relative">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-[20vh] z-0 h-[120vh] w-[220vw] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(0,87,184,0.1)_0%,rgba(88,201,245,0.06)_42%,rgba(242,95,58,0.045)_64%,rgba(12,12,12,0)_92%)] blur-[96px]"
        />
        <FadeIn
          as="nav"
          className="relative z-10 flex justify-between px-6 pt-6 text-sm font-medium uppercase tracking-wider md:px-10 md:pt-8 md:text-lg lg:text-[1.4rem]"
          delay={0}
          y={-20}
        >
          {navItems.map((item) => (
            <a className="transition-opacity duration-200 hover:opacity-70" href={item.href} key={item.label}>
              {item.label}
            </a>
          ))}
        </FadeIn>

        <div className="relative z-10 flex flex-col items-center px-5 pb-20 pt-24 sm:px-8 md:pb-28 md:pt-32">
          <FadeIn y={40}>
            <h1 className="flex flex-col items-center text-center">
              <span className="text-sm font-medium uppercase tracking-[0.35em] text-[#FFD400]">AI 영상 제작</span>
              <span className={`${sectionHeading} mt-5`}>AI Video</span>
            </h1>
          </FadeIn>
          <FadeIn delay={0.15} y={20}>
            <p className="mt-10 max-w-[680px] break-keep px-2 text-center text-[clamp(1rem,1.8vw,1.3rem)] font-medium leading-relaxed">
              {aiLead}
            </p>
          </FadeIn>
          <FadeIn className="mt-10 flex max-w-3xl flex-wrap justify-center gap-2 sm:gap-3" delay={0.25} y={20}>
            {aiBadges.map((badge) => (
              <span
                className="rounded-full border bg-[#0C0C0C]/70 px-4 py-2 text-xs font-black uppercase leading-none tracking-widest sm:px-5 sm:py-2.5 sm:text-sm"
                key={badge.label}
                style={{ borderColor: badge.color, color: badge.color }}
              >
                {badge.label}
                <span className="ml-2 font-light text-[#D7E2EA]/60">{badge.detail}</span>
              </span>
            ))}
          </FadeIn>
          <nav aria-label="breadcrumb" className="mt-12 text-xs text-[#D7E2EA]/45">
            <ol className="flex gap-2">
              <li>
                <a className="hover:opacity-70" href="/">
                  홈
                </a>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page">AI 영상 제작</li>
            </ol>
          </nav>
        </div>
      </header>

      <section className="relative z-10 px-5 pb-20 sm:px-8 md:px-10 md:pb-32" id="works">
        <FadeIn y={40}>
          <h2 className={`${sectionHeading} mb-14 sm:mb-16 md:mb-20`}>Work</h2>
        </FadeIn>
        <div className="mx-auto flex max-w-7xl flex-col gap-8 md:gap-12">
          <WorkCard
            category={publicSeries.category}
            label={publicSeries.label}
            name={publicSeries.name}
            number={publicSeries.number}
            summary={publicSeries.summary}
            title={publicSeries.title}
          >
            <div className="flex flex-col gap-10 md:gap-14">
              {publicSeries.groups.map((group) => (
                <div key={group.label}>
                  <div className="mb-4 flex flex-col gap-1 border-t border-[#D7E2EA]/20 px-1 pt-5 sm:flex-row sm:items-baseline sm:gap-4">
                    <p className="text-xs font-medium uppercase tracking-widest text-[#58C9F5] sm:text-sm">{group.label}</p>
                    <h4 className="break-keep text-base font-medium sm:text-lg">{group.title}</h4>
                  </div>
                  <p className="mb-5 break-keep px-1 text-sm font-light text-[#D7E2EA]/70 sm:text-base">{group.description}</p>
                  <div className="grid items-start gap-8 sm:grid-cols-3 sm:gap-4">
                    {group.videos.map((video) => (
                      <VideoPlayer key={video.id} video={video} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-6 break-keep px-1 text-xs font-medium text-[#D7E2EA]/80 sm:text-sm">
              {publicSeries.meta.map(([label, value]) => `${label} ${value}`).join("  ·  ")}
            </p>
          </WorkCard>

          <WorkCard
            category={personalWork.category}
            label={personalWork.label}
            name={personalWork.name}
            notice={personalWork.notice}
            number={personalWork.number}
            summary={personalWork.summary}
            title={personalWork.title}
          >
            <VideoPlayer video={personalWork.video} />
          </WorkCard>
        </div>
      </section>

      <section
        className="relative bg-white px-5 py-20 text-[#0C0C0C] sm:rounded-t-[50px] sm:px-8 sm:py-24 md:rounded-t-[60px] md:px-10 md:py-32 rounded-t-[40px]"
        id="process"
      >
        <FadeIn y={40}>
          <h2 className="mb-16 text-center text-[clamp(2.5rem,9vw,120px)] font-black uppercase leading-none tracking-tight sm:mb-20 md:mb-24">
            Process
          </h2>
        </FadeIn>
        <ol className="mx-auto max-w-5xl">
          {aiProcess.map(([title, body], index) => (
            <FadeIn as="li" delay={index * 0.1} key={title} y={30}>
              <div className="grid grid-cols-[auto_1fr] items-center gap-5 border-t border-[rgba(12,12,12,0.15)] py-8 sm:gap-8 sm:py-10 md:gap-12 md:py-12">
                <span className="text-[clamp(3rem,10vw,140px)] font-black leading-none">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-[clamp(1rem,2.2vw,2.1rem)] font-medium uppercase leading-tight">{title}</h3>
                  <p className="mt-3 max-w-2xl break-keep text-[clamp(0.85rem,1.6vw,1.25rem)] font-light leading-relaxed opacity-75">
                    {body}
                  </p>
                </div>
              </div>
            </FadeIn>
          ))}
        </ol>

        <div className="mx-auto mt-24 max-w-5xl md:mt-32" id="faq">
          <FadeIn y={40}>
            <h2 className="mb-12 text-center text-[clamp(2.5rem,9vw,120px)] font-black uppercase leading-none tracking-tight md:mb-16">
              FAQ
            </h2>
          </FadeIn>
          <div className="border-b border-[rgba(12,12,12,0.15)]">
            {aiFaq.map(([question, answer]) => (
              <details className="group border-t border-[rgba(12,12,12,0.15)] py-6 md:py-8" key={question}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6">
                  <h3 className="break-keep text-[clamp(1rem,1.8vw,1.5rem)] font-medium">{question}</h3>
                  <span
                    aria-hidden="true"
                    className="text-[clamp(1.5rem,2.5vw,2.25rem)] font-light leading-none transition-transform duration-200 group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-4 max-w-3xl break-keep text-[clamp(0.85rem,1.5vw,1.15rem)] font-light leading-relaxed opacity-75">
                  {answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section
        className="relative z-10 -mt-10 flex flex-col items-center rounded-t-[40px] bg-[#0C0C0C] px-5 py-20 text-center sm:-mt-12 sm:rounded-t-[50px] sm:px-8 md:-mt-14 md:rounded-t-[60px] md:px-10 md:py-28"
        id="contact"
      >
        <FadeIn y={40}>
          <h2 className={sectionHeading}>Contact</h2>
        </FadeIn>
        <FadeIn delay={0.1} y={20}>
          <p className="mt-8 max-w-xl break-keep text-[clamp(1rem,1.6vw,1.2rem)] font-medium">
            AI 영상이 필요한 장면과 용도를 알려주세요. 제작자가 직접 답변드립니다.
          </p>
        </FadeIn>
        <FadeIn className="mt-10 flex w-full max-w-[360px] justify-center sm:w-auto sm:max-w-none" delay={0.2} y={20}>
          <ContactButtons />
        </FadeIn>
        <a
          className="group mt-10 inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#D7E2EA] px-6 py-2.5 text-xs font-medium uppercase tracking-widest transition duration-200 hover:bg-[#D7E2EA]/10 sm:px-10 sm:py-3.5 sm:text-base"
          href="/#services"
        >
          All Services
          <ArrowUpRight
            aria-hidden="true"
            className="h-4 w-4 transition duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </a>
      </section>

      <FooterSection />
    </main>
  );
}

export default AiVideoPage;
