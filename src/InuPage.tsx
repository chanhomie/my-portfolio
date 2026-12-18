import { ArrowUpRight, Play } from "lucide-react";
import { ServiceLinks, Header, FooterSection, WorkLink, external } from "./Site";
import { inuSummary, episodes } from "./episodes";

export default function InuPage() {
  return (
    <>
      <Header />
      <main className="wrap case-page">
        <WorkLink />
        <div className="case-heading">
          <div>
            <p className="eyebrow">Branded Series &nbsp; / &nbsp; 05 Episodes</p>
            <h1>아이누<br />브랜드 숏드라마</h1>
          </div>
          <div>
            <p>{inuSummary}</p>
            <div className="case-meta">930스튜디오 제작 &nbsp; · &nbsp; 5부작 &nbsp; · &nbsp; 총 18분 39초</div>
          </div>
        </div>
        <section className="episodes" aria-label="아이누 전편">
          {episodes.map(ep => (
            <a className="episode" key={ep.id} href={ep.url} {...external} id={"ep" + ep.number}>
              <div className="episode-thumb">
                <img src={ep.image} alt={ep.alt} width="1120" height="630" loading={ep.number === "01" ? "eager" : "lazy"} />
                <span className="play"><Play size={17} fill="currentColor" /></span>
                <small>{ep.time}</small>
              </div>
              <div>
                <span className="episode-number">EP. {ep.number}</span>
                <h2>{ep.name}</h2>
                <p className="dim">{ep.lead}</p>
              </div>
              <span className="episode-link">YouTube에서 보기 <ArrowUpRight size={20} /></span>
            </a>
          ))}
        </section>
        <ServiceLinks topic="drama" />
        <div className="case-actions">
          <WorkLink />
          <a href="https://www.youtube.com/@inu_official" {...external}>아이누 공식 채널 <ArrowUpRight size={17} /></a>
        </div>
      </main>
      <FooterSection />
    </>
  );
}
