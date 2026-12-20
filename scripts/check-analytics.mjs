// A synthetic browser. No Google requests or live analytics events.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import ts from "typescript";

const { outputText } = ts.transpileModule(readFileSync(new URL("../src/analytics.ts", import.meta.url), "utf8"),
  { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 } });
const origin = "https://930studio.co.kr";
const handlers = {}, scripts = [], api = {}, saved = new Map();
const target = {
  addEventListener: (kind, cb) => handlers[kind] = cb,
  removeEventListener: kind => delete handlers[kind],
};
const doc = { ...target, hidden: false, cookie: "", referrer: "https://example.com/private?email=person",
  head: { appendChild: el => scripts.push(el) }, createElement: () => ({}),
  querySelector: () => ({ href: origin + "/" }), querySelectorAll: () => [] };
const win = { ...target };
const location = new URL("http://localhost:5173/");
class Element { closest() { return this; } }
class Video extends Element { controls = true; currentTime = 0; duration = 40; playbackRate = 1;
  id = "g-daily-ep10"; getAttribute() { return "EP.10 강변 야간 러닝"; } }
runInNewContext(outputText, { exports: api, document: doc, window: win, location,
  URL, Element, HTMLVideoElement: Video, localStorage: {
    getItem: k => saved.get(k), setItem: (k,v) => saved.set(k,v), removeItem: k => saved.delete(k) } });
api.setPreference("yes");
assert.equal(scripts.length,0);
location.href = origin + "/?utm_source=proposal&utm_campaign=film&email=person&utm_medium=person@example.com#contact";
const stop = api.listen();
api.track("contact_click");
assert.equal(win.dataLayer,undefined);
api.setPreference("no");
assert.equal(scripts.length,0);
api.setPreference("yes");
api.setPreference("yes");
assert.equal(scripts.length,1);
assert.equal(win.dataLayer.filter(e=>e[0]==="config").length,1);
assert.equal(win.dataLayer[0][2].ad_storage,"denied");
assert.equal(win.dataLayer[2][2].page_location,origin + "/?utm_source=proposal&utm_campaign=film");
assert.equal(win.dataLayer[2][2].page_referrer,"https://example.com/");
const events = name => win.dataLayer.filter(e=>e[0]==="event" && e[1]===name);
const anchor = href => handlers.click({target:Object.assign(new Element(), {href, protocol:new URL(href,origin).protocol,
  hostname:new URL(href,origin).hostname,getAttribute:()=>href,querySelector:()=>null})});
anchor("#contact");
anchor("mailto:test@example.com?subject=secret&body=sensitive");
anchor("https://www.youtube.com/watch?v=Ud72_6is6eg");
for(const name of ["contact_click","email_click","youtube_click"]) assert.equal(events(name).length,1);
assert.doesNotMatch(JSON.stringify(win.dataLayer),/subject|sensitive|private|=person|@/);
const v = new Video();
const update = (type, target=v) => handlers[type]({target,type});
update("playing", Object.assign(new Video(),{controls:false}));
assert.equal(events("film_start").length,0);
update("playing");
for(let i=1;i<=12;i++){ v.currentTime=i;update("timeupdate"); }
update("pause"); update("playing");
v.currentTime=32;update("seeking");update("seeked");
for(let i=33;i<=40;i++){v.currentTime=i;update("timeupdate");}
update("ended");
assert.equal(events("film_start").length,1);
assert.equal(events("film_complete").length,1);
assert.equal(events("film_watch").reduce((n,e)=>n+e[2].watch_seconds,0),20);
api.setPreference("no");
assert.equal(win["ga-disable-"+api.stream],true);
update("playing");anchor("#contact");
assert.equal(events("film_start").length,1);
assert.equal(events("contact_click").length,1);
stop();
assert.deepEqual(handlers,{});
console.log("OK: production-only, opt-in/out, one pageview config, sanitized campaign/referrer, inquiry, video play/seek/watch and cleanup");

const dist = new URL("../dist/",import.meta.url);
const locs = [...readFileSync(new URL("sitemap.xml",dist),"utf8").matchAll(/<loc>([^<]+)<\/loc>/g)];
assert(locs.length > 0);
for (const [,url] of locs) {
  const path = new URL(url).pathname;
  const html = readFileSync(new URL("." + path + "index.html",dist),"utf8");
  assert(!html.includes("www.googletagmanager.com/gtag/js"), "Found unconsented script on " + path);
  const modules = [...html.matchAll(/(?:src|href)="(\/assets\/[^"]+\.js)"/g)];
  assert(modules.some(([,js])=>readFileSync(new URL("."+js,dist),"utf8").includes(api.stream)),path);
}
console.log("All",locs.length,"canonical pages load the opt-in code.");
