import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { ServiceLinks, Header, FooterSection, external, WorkLink } from "./Site";
import { servicePages } from "./serviceContent";
import ServicePage from "./ServicePage";
import { inuPath } from "./episodes";
import { films, youtubeLink, type Film } from "./films";
import { publicSeries, personalWork, type AiVideo } from "./aiVideoContent";
import { details, videos, watchPath } from "./projectContent";

function FilmView({film}: {film: Film}) {
  const next = film.next === "inu" ? { path: inuPath, name: "아이누 숏드라마 5부작" } : films[film.next];
  return (
    <>
      <div className="detail-top">
        <WorkLink/>
        {"youtube" in film && <a className="outbound" href={youtubeLink(film)} {...external}>YouTube에서 보기 <ArrowUpRight size={18}/></a>}
      </div>
      <h1 className="film-title">{film.name}</h1>
      <div className="detail-label">{film.brand} &nbsp; / &nbsp; {film.type} &nbsp; / &nbsp; {film.note}</div>
      {"stills" in film ? (
        <div className="film-stills">
          {film.stills.map(shot => <img key={shot.src} {...shot} />)}
        </div>
      ) : <div className="cinema-player">
        <iframe src={"https://www.youtube-nocookie.com/embed/" + film.youtube + "?rel=0&enablejsapi=1&origin=https%3A%2F%2F930studio.co.kr"}
          title={film.title} allow="encrypted-media; picture-in-picture; fullscreen"
          referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
      </div>}
      <div className="credits">
        <div><span>Production</span><strong>930스튜디오</strong></div>
        <p>{film.description}</p>
      </div>
      <ServiceLinks topic={film === films.track ? "content" : "ad"} />
      <div className="case-actions">
        <WorkLink/><a href={next.path}>{next.name} <ArrowRight size={18}/></a>
      </div>
    </>
  );
}

function AiWatch({video}: {video: AiVideo}) {
  const group = publicSeries.groups.find(g => g.videos.some(v => v.id === video.id));
  const playlist = group?.videos ?? videos;
  const next = playlist[(playlist.indexOf(video) + 1) % playlist.length];
  const [minutes,seconds] = video.duration.slice(2,-1).split("M");
  const duration = seconds ? minutes + "분 " + Number(seconds) + "초" : minutes + "초";
  const vertical = video.height > video.width;
  return (
    <>
      <div className="detail-top">
        <a href={"/ai-video/#" + video.id} className="back-link"><ArrowLeft size={18}/> AI 영상 모아보기</a>
      </div>
      <section className={"watch" + (vertical ? " portrait" : "")}>
        <figure id={video.id}>
          <video width={video.width} height={video.height} aria-label={video.title}
            controls playsInline poster={video.poster} preload="metadata">
            <source src={video.src} type="video/mp4" />
          </video>
        </figure>
        <div>
          <p className="detail-label">{group ? "공공기관 AI 캐릭터 숏폼" : "개인 작업"}</p>
          <h1>{video.title}</h1>
          <p>{video.description}</p>
          <dl>
            <div><dt>제작</dt><dd>930스튜디오</dd></div>
            <div><dt>형식</dt><dd>{vertical ? "세로형 9:16" : "가로형 16:9"} · {duration}</dd></div>
            <div><dt>{group ? "시리즈" : "구분"}</dt><dd>{group?.title ?? personalWork.label}</dd></div>
          </dl>
        </div>
      </section>
      <ServiceLinks topic={group ? "content" : "ad"} />
      <div className="case-actions"><WorkLink/><a href={watchPath(next)}>{next.title} <ArrowRight size={18}/></a></div>
    </>
  );
}

export default function DetailPage({ path }: {path:string}) {
  const service = servicePages.find(s => s.path === path);
  if (service) return <ServicePage page={service}/>;
  const detail = details.find(d => d.path === path);
  if (!detail) throw new Error("Unknown project " + path);
  return (
    <>
      <Header />
      <main className="wrap detail">
        {detail.video ? <AiWatch video={detail.video}/> : <FilmView film={detail.film}/>}
      </main>
      <FooterSection/>
    </>
  );
}
