import { ArrowUpRight, ArrowUp, ArrowLeft, Menu, X, Copy, Check } from "lucide-react";
import { useState } from "react";

export const email = "info@930studio.co.kr";
export const external = { target: "_blank", rel: "noopener noreferrer" };
export const youtube = "https://www.youtube.com/@930Studio";

function Wordmark() {
  return <a href="/" className="wordmark" aria-label="930스튜디오 홈">930STUDIO<i /></a>;
}

export function Header({ home = false }: { home?: boolean }) {
  const [open, setOpen] = useState(false);
  return (
    <header className={'site-head wrap' + (open ? ' is-open' : '')} id="top"
      onKeyDown={e => { if (e.key === "Escape") { setOpen(false); document.getElementById("menu-toggle")?.focus(); } }}
      onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}>
      <Wordmark />
      <nav aria-label="주 메뉴" id="navigation" onClick={() => setOpen(false)}>
        <a href={home ? "#projects" : "/#projects"}>Work</a>
        <a href={home ? "#about" : "/#about"}>Studio</a>
        <a href="/ai-video/">AI Video <ArrowUpRight size={15} /></a>
      </nav>
      <a className="contact-link" href="#contact" onClick={() => setOpen(false)}>제작 문의 <ArrowUpRight size={17} /></a>
      <button type="button" className="menu-toggle" aria-controls="navigation" id="menu-toggle"
        aria-expanded={open} aria-label={open ? "메뉴 닫기" : "메뉴 열기"} onClick={() => setOpen(!open)}>
        {open ? <X /> : <Menu />}
      </button>
    </header>
  );
}

export function WorkLink() {
  return <a href="/#projects" className="back-link"><ArrowLeft size={17} /> 전체 작업 보기</a>;
}

export function FooterSection() {
  const [status, setStatus] = useState("");
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("이메일 주소를 복사했어요");
    } catch {
      setStatus("이메일 주소를 길게 누르거나 선택해 복사해주세요");
    }
    setTimeout(() => setStatus(""), 3000);
  }
  return (
    <footer id="contact" className="wrap site-footer">
      <h2 className="eyebrow">Contact</h2>
      <p className="invite">어떤 이야기를 만들까요?</p>
      <p className="dim">영상의 주제와 공개할 채널, 희망 일정을 보내주세요. 제작자가 직접 답해드립니다.</p>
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
        <a href={youtube} {...external}>YouTube <ArrowUpRight size={16} /></a>
        <a href="#top" className="circle" aria-label="맨 위로"><ArrowUp size={18} /></a>
      </div>
    </footer>
  );
}
