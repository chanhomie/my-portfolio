import { films, type Film } from "./films";
import { publicSeries, personalWork, type AiVideo } from "./aiVideoContent";

export const watchPath = (video: AiVideo) => "/ai-video/" + video.id + "/";
export const videos = [...publicSeries.videos, personalWork.video];

export type Detail = {
  path: string;
  title: string;
  description: string;
  poster: string;
  width: number;
  height: number;
  alt: string;
} & ({ film: Film; video?: never } | { video: AiVideo; film?: never });

export const details: Detail[] = [
  ...Object.values(films).map(film => ({
    ...film, film, title: film.title + " | 930스튜디오",
  })),
  ...videos.map(video => {
    const client = video.id.startsWith("g-") ? "공공기관 AI 캐릭터 숏폼 · " : "";
    return {
      video, path: watchPath(video), title: client + video.title + " | 930스튜디오",
      description: video.description, poster: video.poster,
      width: video.width, height: video.height, alt: video.title,
    };
  }),
];
