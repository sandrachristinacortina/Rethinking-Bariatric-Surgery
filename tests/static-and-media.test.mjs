import { launch, BASE } from "./cdp.mjs";
import { readFileSync, readdirSync, existsSync } from "node:fs";
const ROOT = new URL("../", import.meta.url).pathname.replace(/%20/g, " ");
let pass = 0, fail = 0;
const ok = (n, c, x = "") => { c ? pass++ : fail++; console.log((c ? "PASS " : "FAIL ") + n + (c ? "" : "  -> " + x)); };
const p = await launch(9334);
await p.size(1280, 900);
if (process.env.MOTION === "reduce") {
  await p.goto("more-than-a-smaller-stomach.html");
  await p.eval(`document.getElementById('gb-after').click()`);
  const r = await p.eval(`(()=>{const d=[...document.querySelectorAll('.gb-after .gb-dot')];const cs=getComputedStyle(d[0]);return {anim:cs.animationName,op:cs.opacity,pos:d.map(x=>getComputedStyle(x).offsetDistance).join(',')}})()`);
  ok("reduced motion: dots are static, visible and spread along the path", r.anim === "none" && r.op === "1" && r.pos === "12%,27%,42%,57%,72%,87%", JSON.stringify(r));
  ok("reduced motion: smooth scrolling off", await p.eval(`getComputedStyle(document.documentElement).scrollBehavior`) === "auto");
} else {
  // --- No JavaScript
  await p.send("Emulation.setScriptExecutionDisabled", { value: true });
  const html = f => readFileSync(ROOT + f, "utf8");
  await p.goto("last-resort.html"); await p.shot("tests/output/nojs-m1.png");
  await p.goto("thinking-beyond-today.html"); await p.shot("tests/output/nojs-m4.png");
  await p.goto("what-matters-to-you.html"); await p.shot("tests/output/nojs-m7.png");
  await p.send("Emulation.setScriptExecutionDisabled", { value: false });
  // static checks that do not need JS: links resolve, nav present in markup
  const files = readdirSync(ROOT).filter(f => f.endsWith(".html"));
  let broken = [], ext = new Set();
  for (const f of files) {
    const h = html(f);
    for (const m of h.matchAll(/(?:href|src)="([^"]+)"/g)) {
      const u = m[1];
      if (u.startsWith("http")) { ext.add(u); continue; }
      if (u.startsWith("tel:") || u.startsWith("#")) { if (u.startsWith("#") && !h.includes(`id="${u.slice(1)}"`)) broken.push(f + " " + u); continue; }
      const [file, hash] = u.split("#");
      if (!existsSync(ROOT + file.replace(/\?v=[0-9a-f]{8}$/, ""))) broken.push(f + " " + u);
      else if (hash && !html(file).includes(`id="${hash}"`)) broken.push(f + " " + u);
    }
    for (const m of h.matchAll(/aria-(?:labelledby|describedby)="([^"]+)"/g)) for (const id of m[1].split(" ")) if (!h.includes(`id="${id}"`)) broken.push(f + " missing id " + id);
    const ids = [...h.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]); const dup = ids.filter((x, i) => ids.indexOf(x) !== i); if (dup.length) broken.push(f + " duplicate ids " + dup);
    for (const m of h.matchAll(/\sfor="([^"]+)"/g)) if (!h.includes(`id="${m[1]}"`)) broken.push(f + " label for " + m[1]);
  }
  ok(`links: every internal link, anchor and ARIA id reference resolves (${files.length} pages)`, broken.length === 0, broken.join(" | "));
  console.log("external links:", [...ext].join("\n  "));
  const allText = files.map(html).join("\n");
  ok("content: no brand-name medications", !/ozempic|wegovy|mounjaro|zepbound|saxenda|rybelsus|contrave|semaglutide|tirzepatide|liraglutide/i.test(allText));
  ok("content: no third-party scripts, fonts, iframes or trackers", !/<script[^>]+src="http|<iframe|googletagmanager|gtag\(|analytics|fonts\.googleapis|facebook|hotjar/i.test(allText + readFileSync(ROOT + "assets/course.js", "utf8") + readFileSync(ROOT + "assets/course.css", "utf8") + readFileSync(ROOT + "assets/site.css", "utf8")));
  const js = readFileSync(ROOT + "assets/course.js", "utf8").replace(/\/\/.*$/gm, "").replace(/\/\*[\s\S]*?\*\//g, "");
  ok("code: course.js has no fetch / XHR / sendBeacon / WebSocket / cookie / innerHTML / sessionStorage", !/fetch\(|XMLHttpRequest|sendBeacon|WebSocket|EventSource|document\.cookie|innerHTML|sessionStorage|\.src\s*=\s*["'`]http/.test(js));
  ok("code: localStorage is written in exactly one place", (js.match(/localStorage\.setItem/g) || []).length === 1);
  ok("no fields ask for name, birth date, health number, email, weight, BMI or insurer", !/<(input|textarea|select)[^>]*(name|id)="[^"]*(email|dob|birth|phn|weight|bmi|insurer|fullname|first|last-name)/i.test(allText) && !/type="email"|type="tel"|type="date"/.test(allText));

  // --- Video component: available + file missing -> removed; available + file present -> player
  await p.send("Page.addScriptToEvaluateOnNewDocument", { source: `let __v; Object.defineProperty(window,'RBS_VIDEOS',{configurable:true,get(){return __v},set(x){const v=x.items['surgery-treats-not-cures']; v.available=true; delete v.captions; v.transcript=['Test transcript paragraph.']; __v=x}});` });
  await p.goto("life-after-surgery.html");
  const v = await p.eval(`(()=>{const s=document.querySelector('[data-video]');const el=s.querySelector('video');return el&&{controls:el.controls,preload:el.preload,autoplay:el.autoplay,track:s.querySelector('track')?.getAttribute('src'),kind:s.querySelector('track')?.kind,src:s.querySelector('source').getAttribute('src'),tr:!!s.querySelector('details'),ratio:getComputedStyle(s.querySelector('.video-frame')).aspectRatio}})()`);
  ok("video: when marked available -> native controls, preload none, no autoplay, captions track, transcript, 16:9", v && v.controls && v.preload === "none" && !v.autoplay && v.track.endsWith("surgery-treats-not-cures.vtt") && v.kind === "captions" && v.src === "assets/videos/bariatric-education/surgery-treats-not-cures.mp4" && v.tr && v.ratio === "16 / 9", JSON.stringify(v));
  ok("video: nothing requested before play (no preloading)", !p.requests().some(r => r.includes(".mp4")));
  // Every video file now exists, so a missing file is simulated by blocking its URL.
  await p.send("Network.setBlockedURLs", { urls: ["*surgery-treats-not-cures.mp4"] });
  await p.eval(`document.querySelector('video').load()`); await new Promise(r => setTimeout(r, 800));
  ok("video: marked available but file missing -> player removed, no dead control", await p.eval(`document.querySelector('[data-video]').childElementCount===0 && getComputedStyle(document.querySelector('[data-video]')).display==='none'`));
  await p.send("Network.setBlockedURLs", { urls: [] });
  // print CSS for notes
  await p.goto("what-matters-to-you.html");
  await p.eval(`document.querySelector('input[value="open"]').click(); document.querySelector('[data-aid] button[type=submit]').click(); document.documentElement.classList.add('print-notes')`);
  await p.send("Emulation.setEmulatedMedia", { media: "print" });
  const pr = await p.eval(`({head:getComputedStyle(document.querySelector('.site-header')).display, form:getComputedStyle(document.querySelector('[data-aid]')).display, btn:getComputedStyle(document.querySelector('#notes .btn-row')).display, notes:getComputedStyle(document.getElementById('notes')).display, bg:getComputedStyle(document.body).backgroundColor, ink:getComputedStyle(document.querySelector('#notes li')).color, foot:getComputedStyle(document.querySelector('.site-footer')).display, side:getComputedStyle(document.querySelector('.course-nav')).display})`);
  ok("print: notes only, black on white, no navigation or buttons", pr.head === "none" && pr.form === "none" && pr.btn === "none" && pr.notes === "block" && pr.bg === "rgb(255, 255, 255)" && pr.ink === "rgb(0, 0, 0)" && pr.foot === "none" && pr.side === "none", JSON.stringify(pr));
  const pdf = await p.send("Page.printToPDF", { printBackground: true });
  (await import("node:fs")).writeFileSync("tests/output/notes-print.pdf", Buffer.from(pdf.data, "base64"));
  await p.send("Emulation.setEmulatedMedia", { media: "" });
  ok("console: no unexpected errors", p.errors().filter(e => !e.includes("surgery-treats-not-cures.mp4") && !e.includes("404") && !e.includes("ERR_BLOCKED_BY_CLIENT")).length === 0, p.errors().join("\n"));
}
console.log(`\n${pass} passed, ${fail} failed`);
p.close();
