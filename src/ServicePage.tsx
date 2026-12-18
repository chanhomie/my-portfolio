import { ArrowUpRight } from "lucide-react";
import { Header, FooterSection, email } from "./Site";
import { type ServicePageData } from "./serviceContent";
import { serviceLinks } from "./serviceLinks";

export default function ServicePage({ page }: { page: ServicePageData }) {
  const subject = page.service + " 문의";
  const prompts = ["브랜드 또는 기관명", ...page.brief, "예산 범위 (선택)", "담당자 연락처"];
  const draft = prompts.map(label => label + "  ").join("\r\n\r\n");
  return <>
    <Header />
    <main className={"wrap production production-" + page.key}>
      <nav className="production-nav" aria-label="제작 분야">
        {serviceLinks.map(s => <a key={s.path} href={s.path}
          aria-current={s.path === page.path ? "page" : undefined}>{s.service}</a>)}
      </nav>
      <header className="production-title">
        <div><span className="eyebrow">{page.format}</span><h1>{page.service}</h1></div>
        <div>
          <p>{page.lead}</p>
          <a className="production-link" href={page.featured.url}>{page.featured.label} <ArrowUpRight /></a>
        </div>
      </header>
      <section className="production-examples" aria-label={page.service + " 사례"}>
        {page.examples.map(example => <a href={example.url} key={example.name}>
          <div className="production-stills">{example.images.map(shot =>
            <span key={shot.src}><img src={shot.src} alt={shot.alt}/></span>)}</div>
          <h2>{example.name} <ArrowUpRight /></h2>
          <p className="dim">{example.caption}</p>
        </a>)}
      </section>
      <section className="info-row">
        <h2>{page.guide}</h2>
        <div>{page.notes.map(([title,body]) => <div className="production-note" key={title}>
          <h3>{title}</h3><p className="dim">{body}</p>
        </div>)}</div>
      </section>
      <section id="faq" className="info-row">
        <h2>의뢰 전 자주 묻는 질문</h2>
        <div>{page.questions.map(([q,a]) => <details key={q}>
          <summary>{q}</summary><p className="dim">{a}</p>
        </details>)}</div>
      </section>
      <section className="info-row production-contact">
        <h2>{subject}</h2>
        <div>
          <p>아래 항목 중 정해진 내용만 보내주세요.</p>
          <ul>{page.brief.map(label => <li key={label}>{label}</li>)}</ul>
          <a className="production-link" href={"mailto:" + email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(draft)}>
            문의 메일 작성 <ArrowUpRight />
          </a>
        </div>
      </section>
    </main>
    <FooterSection/>
  </>;
}
