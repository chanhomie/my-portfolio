// The web stream ID is public. Only the production origin may load the tag.
export const stream = "G-4627JKP5P8";
const origin = "https://930studio.co.kr";
export const preferenceKey = "930.analytics.v1";
export function enabled() {
  return location.origin === origin && /^G-[A-Z0-9]+$/.test(stream);
}

type Decision = "yes" | "no";
let choice: Decision | null = null;
let loaded = false;
declare global {
  interface Window {
    dataLayer?: IArguments[];
    [key: `ga-disable-${string}`]: boolean;
  }
}

export function preference(): Decision | null {
  try {
    const stored = localStorage.getItem(preferenceKey);
    return stored === "yes" || stored === "no" ? stored : null;
  } catch { return null; }
}

// gtag.js reads the argument objects from dataLayer, not arrays.
function tag(..._args: unknown[]) {
  (window.dataLayer ??= []).push(arguments);
}

export function landingPage(href: string, canonical: string) {
  const page = new URL(canonical);
  page.hash = "";
  page.search = "";
  const params = new URL(href).searchParams;
  for (const param of ["utm_source", "utm_medium", "utm_campaign", "utm_content"]) {
    const value = params.get(param);
    if (value && /^[a-z0-9가-힣_. -]{1,64}$/i.test(value) && !/\d{7}/.test(value)) {
      page.searchParams.set(param, value);
    }
  }
  return page.href;
}

const adConsent = { ad_storage: "denied", ad_personalization: "denied", ad_user_data: "denied" };
export function setPreference(value: Decision | null, save = true) {
  if (!enabled()) return;
  if (save) {
    try {
      if (value) localStorage.setItem(preferenceKey, value);
      else localStorage.removeItem(preferenceKey);
    } catch { /* Respect this choice for this page only. */ }
  }
  if (value === choice && value === "yes") return;
  if (value !== choice) plays = new WeakMap();
  choice = value;
  window[`ga-disable-${stream}`] = value !== "yes";
  if (value !== "yes") {
    if (loaded) tag("consent", "update", { ...adConsent, analytics_storage: "denied" });
    for (const part of document.cookie.split(";")) {
      const key = part.trim().split("=")[0];
      if (key === "_ga" || key === "_ga_" + stream.slice(2)) {
        for (const suffix of ["", "; Domain=930studio.co.kr"]) {
          document.cookie = key + "=; Max-Age=0; Path=/; Secure; SameSite=Lax" + suffix;
        }
      }
    }
    return;
  }
  if (loaded) {
    tag("consent", "update", { ...adConsent, analytics_storage: "granted" });
    return;
  }
  loaded = true;
  const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.href || location.origin;
  let referrer = "";
  try { referrer = new URL(document.referrer).origin + "/"; } catch { /* Direct visit */ }
  tag("consent", "default", { ...adConsent, analytics_storage: "granted" });
  tag("js", new Date());
  tag("config", stream, {
    page_location: landingPage(location.href, canonical),
    page_referrer: referrer,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    cookie_expires: 60 * 60 * 24 * 90,
    cookie_flags: "SameSite=Lax;Secure",
  });
  const script = document.createElement("script");
  script.async = true;
  script.referrerPolicy = "origin";
  script.src = "https://www.googletagmanager.com/gtag/js?id=" + stream;
  document.head.appendChild(script);
}

type EventName = "contact_click" | "email_click" | "email_copy" | "youtube_click" |
  "work_open" | "film_start" | "film_progress" | "film_complete" | "film_watch" | "hero_resume";
export function track(event: EventName, data: Record<string,string | number> = {}) {
  if (choice === "yes" && loaded) tag("event", event, data);
}

function click(event: MouseEvent) {
  if (!(event.target instanceof Element)) return;
  const a = event.target.closest("a");
  if (a?.protocol === "mailto:") {
    track("email_click", { placement: a.closest("footer") ? "footer" : "service" });
  } else if (a?.getAttribute("href") === "#contact") {
    track("contact_click");
  } else if (a?.hostname === "www.youtube.com") {
    const id = new URL(a.href).searchParams.get("v");
    if (id && /^[\w-]{11}$/.test(id)) track("youtube_click", { video_id: id, video_title: a.querySelector("h2")?.textContent || document.title });
  } else if (a?.origin === origin && /^\/(work|ai-video)\//.test(a.pathname)) {
    track("work_open", { work_path: a.pathname });
  }
}

// Only controlled, locally hosted films. Hero previews loop automatically.
// Add up visible, playing intervals. Never count jumps along the seek bar as watch time.
type Play = { last: number; seconds: number; reported: number; mark: number };
let plays = new WeakMap<HTMLVideoElement, Play>();
function measure(video: HTMLVideoElement, kind: string) {
  if (choice !== "yes" || !video.controls || video.autoplay) return;
  const video_id = video.closest("figure")?.id;
  if (!video_id) return;
  const data = { video_id, video_title: video.getAttribute("aria-label") || video_id };
  let state = plays.get(video);
  const now = video.currentTime;
  if (kind === "playing" && !document.hidden) {
    if (!state) {
      state = { last: now, seconds: 0, reported: 0, mark: 0 };
      plays.set(video, state);
      track("film_start", data);
    }
    state.last = now;
  }
  if (!state) return;
  const elapsed = (now - state.last) / video.playbackRate;
  if (!video.seeking && kind !== "seeked" && kind !== "seeking" && !document.hidden && elapsed > 0 && elapsed < 2) {
    state.seconds += elapsed;
  }
  state.last = now;
  if (kind === "timeupdate" && !document.hidden && !video.paused && !video.seeking && isFinite(video.duration) && video.duration > 0) {
    const percent = Math.floor(100 * now / video.duration);
    const mark = [90,75,50,25].find(n => percent >= n);
    if (mark && mark > state.mark) {
      state.mark = mark;
      track("film_progress", { ...data, video_percent: mark });
    }
  }
  const total = Math.floor(state.seconds);
  if (total > state.reported && (kind !== "timeupdate" || total - state.reported >= 15)) {
    track("film_watch", { ...data, watch_seconds: total - state.reported });
    state.reported = total;
  }
  if (kind === "ended") {
    track("film_complete", data);
    plays.delete(video);
  }
}

export function listen() {
  if (!enabled()) return;
  const storage = (e: StorageEvent) => {
    if (e.key === preferenceKey || e.key === null) setPreference(preference(), false);
  };
  const restore = (e: PageTransitionEvent) => { if (e.persisted) setPreference(preference(), false); };
  const kinds = ["playing", "timeupdate", "seeking", "seeked", "pause", "ended"];
  const media = (event: Event) => {
    if (event.target instanceof HTMLVideoElement) measure(event.target, event.type);
  };
  const visibility = () => {
    document.querySelectorAll("video[controls]").forEach(video => {
      if (video instanceof HTMLVideoElement) {
        measure(video, document.hidden || video.paused ? "flush" : "playing");
      }
    });
  };
  for (const type of kinds) document.addEventListener(type, media, true);
  document.addEventListener("visibilitychange", visibility);
  window.addEventListener("storage", storage);
  window.addEventListener("pageshow", restore);
  document.addEventListener("click", click, true);
  return () => {
    for (const type of kinds) document.removeEventListener(type, media, true);
    document.removeEventListener("visibilitychange", visibility);
    window.removeEventListener("storage", storage);
    window.removeEventListener("pageshow", restore);
    document.removeEventListener("click", click, true);
  };
}
