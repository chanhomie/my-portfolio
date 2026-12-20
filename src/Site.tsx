import { ArrowUpRight, ArrowUp, ArrowLeft, Copy, Check } from "lucide-react";
import { serviceLinks, services, type ServiceKey } from "./serviceLinks";
import { useState } from "react";
import AnalyticsChoice from "./AnalyticsChoice";
import { track } from "./analytics";

export const email = "info@930studio.co.kr";
export const external = { target: "_blank", rel: "noopener noreferrer" };
export const youtube = "https://www.youtube.com/@930Studio";

function Wordmark() {
  return (
    <a href="/" className="wordmark" aria-label="930스튜디오 홈">
      <svg aria-hidden="true" viewBox="0 0 163 62" fill="currentColor">
        <g transform="translate(9 1) skewX(-8)" fillRule="evenodd">
          <path d="M0 42h18c1 4 4 5 7 5 6 0 9-5 9-14-4 4-9 6-15 6C8 39 0 33 0 21 0 8 11 0 26 0c18 0 27 10 27 29 0 20-11 31-28 31C10 60 1 53 0 42Zm18-21c0 5 3 8 8 8s8-4 8-8-3-8-8-8-8 3-8 8Z"/>
          <path d="M53 19C54 7 63 0 79 0c15 0 24 6 24 16 0 6-4 11-11 13 8 1 12 6 12 13 0 11-10 18-26 18-17 0-26-7-26-20h18c0 5 4 7 8 7 5 0 8-2 8-6s-3-6-9-6h-5V24h5c5 0 8-2 8-6s-3-5-7-5-7 2-7 6Z"/>
          <path d="M104 30C104 10 114 0 130 0s26 10 26 30-10 30-26 30-26-10-26-30Zm18 0c0 12 2 17 8 17s8-5 8-17-2-17-8-17-8 5-8 17Z"/>
        </g>
      </svg>
      <span>STUDIO</span>
    </a>
  );
}

export function Header({ home = false }: { home?: boolean }) {
  return (
    <header className="site-head wrap" id="top">
      <Wordmark />
      <nav aria-label="주 메뉴">
        <a href={home ? "#projects" : "/#projects"}>Work</a>
        <a href={home ? "#about" : "/#about"}>Studio</a>
      </nav>
      <a className="contact-link" href="#contact" aria-label="Contact 제작 문의">Contact <ArrowUpRight size={17} /></a>
    </header>
  );
}

export function ServiceLinks({ topic }: { topic?: ServiceKey }) {
  const links = topic ? [services[topic]] : serviceLinks;
  return <nav aria-label="제작 안내" className="production-links">
    {links.map(s => <a href={s.path} key={s.path}>
      {s.service}{topic && " 과정과 견적 기준"}<ArrowUpRight size={15} aria-hidden="true"/>
    </a>)}
    {!topic && <a href="/ai-video/">AI 애니메이션<ArrowUpRight size={15} aria-hidden="true"/></a>}
  </nav>;
}

export function WorkLink() {
  return <a href="/#projects" className="back-link"><ArrowLeft size={17} /> 전체 작업 보기</a>;
}

export function FooterSection() {
  const [status, setStatus] = useState("");
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      track("email_copy");
      setStatus("이메일 주소를 복사했어요");
    } catch {
      setStatus("이메일 주소를 길게 누르거나 선택해 복사해주세요");
    }
    setTimeout(() => setStatus(""), 3000);
  }
  return (
    <footer id="contact" className="wrap site-footer">
      <h2 className="footer-label">Contact &nbsp; / &nbsp; 제작 문의</h2>
      <div className="mail-row">
        <a href={"mailto:" + email}>{email}<ArrowUpRight /></a>
        <button className="circle" onClick={copyEmail} aria-label="이메일 주소 복사" title="이메일 주소 복사">
          {status.startsWith("이메일 주소를 복사") ? <Check size={17} /> : <Copy size={17} />}
        </button>
        <span role="status">{status}</span>
      </div>
      <div className="colophon">
        <Wordmark />
        <span>930스튜디오 · 경기 수원시 · 사업자등록번호 265-21-02406</span>
        <AnalyticsChoice />
        <a href={youtube} {...external}>YouTube <ArrowUpRight size={16} /></a>
        <a href="#top" className="circle" aria-label="맨 위로"><ArrowUp size={18} /></a>
      </div>
    </footer>
  );
}
