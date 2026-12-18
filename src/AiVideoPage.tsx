import { watchPath } from "./projectContent";
import { ArrowUpRight } from "lucide-react";
import { ServiceLinks, Header, FooterSection, WorkLink } from "./Site";
import { aiFaq, aiLead, aiProcess, personalWork, publicSeries, type AiVideo } from "./aiVideoContent";

function VideoPlayer({ video }: { video: AiVideo }) {
  return (
    <figure id={video.id}>
      <video aria-label={video.title} aria-describedby={video.id + "-caption"}
        controls height={video.height} width={video.width} playsInline poster={video.poster} preload="none"
        onPlay={({currentTarget}) => {
          document.querySelectorAll("video").forEach(el => { if (el !== currentTarget) el.pause(); });
        }}>
        <source src={video.src} type="video/mp4" />
      </video>
      <figcaption id={video.id + "-caption"}>
        <strong>{video.title}</strong>
        <p className="dim">{video.description}</p>
        <a className="watch-link" href={watchPath(video)} aria-label={video.title + " 개별 영상 보기"}>개별 영상 보기 <ArrowUpRight size={16} /></a>
      </figcaption>
    </figure>
  );
}

export default function AiVideoPage() {
  return (
    <>
      <Header />
      <main className="wrap case-page ai">
        <WorkLink />
        <div className="case-heading">
          <div>
            <p className="eyebrow">AI Video</p>
            <h1>AI 영상 제작</h1>
          </div>
          <div>
            <p>{aiLead}</p>
            <div className="case-meta"><a href="#works">작업 보기</a><a href="#process">제작 과정</a><a href="#faq">FAQ</a></div>
          </div>
        </div>
        <section id="works">
          <div className="feature">
            <div>
              <p className="eyebrow">{publicSeries.label}</p>
              <h2>AI 애니메이션 제작 · 캐릭터 숏폼 20편</h2>
            </div>
            <p className="dim">{publicSeries.summary}</p>
          </div>
          {publicSeries.groups.map((group,i) =>
            <section className="ai-group" id={i === 0 ? "travel" : "daily"} key={group.label}>
              <h3>{group.title}</h3>
              <p className="dim">{group.description}</p>
              <div>{group.videos.map(video => <VideoPlayer video={video} key={video.id} />)}</div>
            </section>
          )}
          <div className="personal">
            <div>
              <p className="eyebrow">{personalWork.label}</p>
              <h2>{personalWork.title}</h2>
              <p className="dim">{personalWork.summary}</p>
              <p className="notice">{personalWork.notice}</p>
            </div>
            <VideoPlayer video={personalWork.video} />
          </div>
        </section>
        <section id="process" className="info-row">
          <h2 className="display">Process</h2>
          <div>{aiProcess.map(([title, body], i) => <div key={title}>
            <h3>0{i+1} &nbsp; {title}</h3>
            <p className="dim">{body}</p>
          </div>)}</div>
        </section>
        <section id="faq" className="info-row">
          <h2 className="display">FAQ</h2>
          <div>{aiFaq.map(([q,a]) => <details key={q}><summary>{q}</summary><p className="dim">{a}</p></details>)}</div>
        </section>
        <ServiceLinks topic="content" />
        <div className="case-actions"><WorkLink /><a href="/#services">제작 분야 보기</a></div>
      </main>
      <FooterSection />
    </>
  );
}
