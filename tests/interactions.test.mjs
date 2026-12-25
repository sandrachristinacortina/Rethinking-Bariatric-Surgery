import { launch, BASE } from "./cdp.mjs";
const p = await launch();
let pass = 0, fail = 0;
const ok = (name, cond, extra = "") => { cond ? pass++ : fail++; console.log((cond ? "PASS " : "FAIL ") + name + (cond ? "" : "  -> " + extra)); };
const wait = ms => new Promise(r => setTimeout(r, ms));
const MODS = ["last-resort","more-than-a-smaller-stomach","overlapping-biology","thinking-beyond-today","life-after-surgery","eligibility-and-suitability","what-matters-to-you"];
const all = ["index", ...MODS];

// --- responsive: no horizontal overflow at 4 widths
for (const w of [375, 768, 1280, 1440]) {
  await p.size(w, 900);
  let bad = [];
  for (const n of all) { await p.goto(n + ".html"); const o = await p.eval(`document.documentElement.scrollWidth - window.innerWidth`); if (o > 0) bad.push(n + ":" + o); }
  ok(`no horizontal overflow at ${w}px (8 pages)`, bad.length === 0, bad.join(","));
}
// sidebar on desktop, menu on mobile
await p.size(1280, 900); await p.goto("last-resort.html");
ok("desktop: sidebar visible, header menu hidden", await p.eval(`getComputedStyle(document.querySelector('.course-nav')).display==='block' && getComputedStyle(document.querySelector('.menu')).display==='none'`));
await p.size(375, 800); await p.goto("last-resort.html");
ok("mobile: sidebar hidden, header menu visible", await p.eval(`getComputedStyle(document.querySelector('.course-nav')).display==='none' && getComputedStyle(document.querySelector('.menu')).display!=='none'`));
await p.eval(`document.querySelector('.menu summary').click()`);
ok("mobile menu opens with 7 module links", await p.eval(`document.querySelector('.menu').open && document.querySelectorAll('.menu-panel ol a').length===7`));
await p.key("Escape");
ok("Escape closes the menu", await p.eval(`!document.querySelector('.menu').open`));

// --- structure per page
await p.size(1280, 900);
for (const [i, n] of MODS.entries()) {
  await p.goto(n + ".html");
  const r = await p.eval(`({h1:document.querySelectorAll('h1').length, prev:!!document.querySelector('.pager .prev'), next:!!document.querySelector('.pager .next'), ov:!!document.querySelector('a[href="index.html#modules"]'), take:!!document.querySelector('.takeaway')||${i===6}, cur:document.querySelector('.course-nav a[aria-current="page"]')?.getAttribute('href'), lang:document.documentElement.lang,
    unl:[...document.querySelectorAll('input,textarea,select')].filter(e=>!(e.labels&&e.labels.length)&&!e.getAttribute('aria-label')).length,
    imgs:[...document.querySelectorAll('svg[role=img]')].filter(s=>!s.getAttribute('aria-label')&&!s.getAttribute('aria-labelledby')).length,
    heads:[...document.querySelectorAll('h1,h2,h3,h4')].map(h=>+h.tagName[1])})`);
  let skip = false; for (let k = 1; k < r.heads.length; k++) if (r.heads[k] - r.heads[k-1] > 1) skip = true;
  ok(`module ${i+1}: one h1, pager, overview link, takeaway, current nav, labels, heading order`, r.h1===1 && (i===0 ? !r.prev : r.prev) && r.next && r.ov && r.take && r.cur===n+".html" && r.unl===0 && r.imgs===0 && !skip && r.lang==="en-CA", JSON.stringify(r));
}

// --- progress, pathway, resume, reset
await p.goto("index.html"); await p.eval(`localStorage.clear()`); await p.goto("index.html");
ok("fresh visit: resume card hidden, 0 of 7", await p.eval(`document.querySelector('[data-resume]').hidden && document.querySelector('[data-progress-text]').textContent.startsWith('0 of 7')`));
await p.eval(`document.querySelector('[data-set-path="considering"]').click()`); await wait(500);
ok("pathway B opens module 4", (await p.eval(`location.pathname`)).endsWith("thinking-beyond-today.html"));
await p.goto("index.html");
ok("pathway B: suggested badges on modules 4-6 only", await p.eval(`[...document.querySelectorAll('.topic-card')].map(c=>getComputedStyle(c.querySelector('.suggested')).display!=='none'?1:0).join('')`) === "0001110");
ok("resume card shows module 4", await p.eval(`!document.querySelector('[data-resume]').hidden && document.querySelector('[data-resume-title]').textContent.includes('Module 4') && document.querySelector('[data-resume-link]').getAttribute('href')==='thinking-beyond-today.html'`));
await p.eval(`document.querySelector('[data-set-path="curious"]').click()`); await wait(500);
ok("pathway A opens module 1", (await p.eval(`location.pathname`)).endsWith("last-resort.html"));
ok("module page progress reads 2 of 7", await p.eval(`document.querySelector('.course-nav [data-progress-text]').textContent`) === "2 of 7 modules opened");
const stored = await p.eval(`JSON.stringify(Object.fromEntries(Object.keys(localStorage).map(k=>[k,localStorage.getItem(k)])))`);
ok("localStorage holds only progress + pathway", stored === JSON.stringify({ "rbs-course-progress": JSON.stringify({ viewed: ["thinking-beyond-today","last-resort"], last: "last-resort", path: "curious" }) }), stored);
await p.goto("index.html");
await p.eval(`document.querySelector('[data-reset-progress]').click()`);
ok("reset clears storage, resume card and progress", await p.eval(`localStorage.length===0 && document.querySelector('[data-resume]').hidden && document.querySelector('[data-progress-text]').textContent.startsWith('0 of 7') && document.querySelector('[data-reset-status]').textContent.length>0 && !document.body.hasAttribute('data-path')`));
// storage unavailable
await p.send("Page.addScriptToEvaluateOnNewDocument", { source: `window.__blk && Object.defineProperty(window,'localStorage',{get(){throw new Error('blocked')}})` }).catch(()=>{});
const sid = (await p.send("Page.addScriptToEvaluateOnNewDocument", { source: `Object.defineProperty(window,'localStorage',{get(){throw new DOMException('blocked','SecurityError')}})` })).identifier;
const e0 = p.errors().length;
await p.goto("thinking-beyond-today.html");
ok("storage unavailable: page still works, no errors", await p.eval(`document.querySelector('[data-out="with"]').textContent`) === "$3,000" && p.errors().length === e0, p.errors().slice(e0).join("|"));
await p.send("Page.removeScriptToEvaluateOnNewDocument", { identifier: sid });

// --- Module 1 reflection
await p.goto("last-resort.html");
ok("M1: feedback hidden until a choice is made", await p.eval(`document.querySelector('[data-reflect-feedback]').hidden`));
const fbs = {};
for (const v of ["last-resort","restriction","biology","unsure"]) { await p.eval(`document.querySelector('input[value="${v}"]').click()`); fbs[v] = await p.eval(`document.querySelector('[data-reflect-feedback]').textContent`); }
ok("M1: each choice gives its own feedback, no right/wrong marking", fbs["last-resort"].startsWith("Surgery is sometimes described") && fbs.restriction.startsWith("Changes to the size") && fbs.biology.startsWith("Exactly.") && fbs.unsure.startsWith("That is completely reasonable") && !(await p.eval(`document.querySelector('[data-reflect-feedback]').className + document.body.innerText`)).match(/\b(incorrect|that is wrong|correct answer|is-correct|is-wrong)\b/i), JSON.stringify(fbs));

// --- Module 2 toggle + reduced motion handled separately
await p.goto("more-than-a-smaller-stomach.html");
const vis = `[...document.querySelectorAll('.gb-text > div')].map(d=>getComputedStyle(d).display!=='none'?d.className:'').join('')`;
ok("M2: 'before' shown by default", await p.eval(vis) === "gb-before");
await p.eval(`document.getElementById('gb-before').focus()`); await p.key("ArrowRight");
ok("M2: arrow key switches to 'after'", await p.eval(vis) === "gb-after" && await p.eval(`document.getElementById('gb-after').checked`));
ok("M2: dots animate (after view)", await p.eval(`getComputedStyle(document.querySelector('.gb-after .gb-dot')).animationName`) === "gb-travel");
ok("M2: simplified-representation statement present", (await p.eval(`document.body.innerText`)).includes("This illustration is a simplified representation. Hormonal responses vary by procedure and individual."));
ok("M2: four anatomy diagrams in expandable sections", await p.eval(`document.querySelectorAll('details.disclosure svg.anat').length`) === 4);

// --- Module 4 calculator
await p.goto("thinking-beyond-today.html");
const out = () => p.eval(`({w:document.querySelector('[data-out="with"]').textContent,wo:document.querySelector('[data-out="without"]').textContent,d:document.querySelector('[data-out="diff"]').textContent,bw:parseFloat(document.querySelector('[data-bar="with"] .bar-fill').style.width),bwo:parseFloat(document.querySelector('[data-bar="without"] .bar-fill').style.width),e1:document.getElementById('calc-cost-err').hidden,e2:document.getElementById('calc-cov-err').hidden})`);
const set = (id, v) => p.eval(`(()=>{const e=document.getElementById('${id}');e.value='${v}';e.dispatchEvent(new Event('input',{bubbles:true}))})()`);
const yrs = v => p.eval(`document.querySelector('input[name="calc-years"][value="${v}"]').click()`);
let o = await out();
ok("calc default $250 / 80% / 5y -> $3,000 / $15,000 / $12,000", o.w==="$3,000" && o.wo==="$15,000" && o.d==="$12,000", JSON.stringify(o));
ok("calc chart proportional (20% vs 100%)", Math.abs(o.bw-20)<0.01 && o.bwo===100, JSON.stringify(o));
await wait(900);
ok("calc announces result in live region", (await p.eval(`document.querySelector('[data-calc-live]').textContent`)).includes("$12,000"));
await set("calc-cost", 0); o = await out();
ok("calc $0 -> all $0, empty bars, no error", o.w==="$0" && o.wo==="$0" && o.d==="$0" && o.bw===0 && o.bwo===0 && o.e1, JSON.stringify(o));
await set("calc-cost", 2000); await set("calc-cov", 0); await yrs(10); o = await out();
ok("calc $2,000 / 0% / 10y -> $240,000 / $240,000 / $0", o.w==="$240,000" && o.wo==="$240,000" && o.d==="$0" && o.bw===100, JSON.stringify(o));
await set("calc-cov", 100); await yrs(1); o = await out();
ok("calc 100% / 1y -> $0 / $24,000 / $24,000", o.w==="$0" && o.wo==="$24,000" && o.d==="$24,000" && o.bw===0, JSON.stringify(o));
await set("calc-cost", ""); o = await out();
ok("calc empty input -> treated as $0 with message", o.wo==="$0" && !o.e1, JSON.stringify(o));
await set("calc-cost", 5000); o = await out();
ok("calc over-range input -> clamped to $2,000 with message", o.wo==="$24,000" && !o.e1, JSON.stringify(o));
await set("calc-cost", -5); await set("calc-cov", 150); o = await out();
ok("calc negative / >100% -> clamped with messages", o.wo==="$0" && !o.e1 && !o.e2, JSON.stringify(o));
await set("calc-cost", "249.99"); await set("calc-cov", 80); await yrs(5); o = await out();
ok("calc cents handled exactly ($249.99 -> $14,999.40 / $2,999.88)", o.wo==="$14,999.40" && o.w==="$2,999.88" && o.d==="$11,999.52", JSON.stringify(o));
await p.eval(`(()=>{const e=document.getElementById('calc-cost-range');e.value=500;e.dispatchEvent(new Event('input',{bubbles:true}))})()`);
ok("calc slider updates number field and result", await p.eval(`document.getElementById('calc-cost').value`) === "500" && (await out()).wo === "$30,000");
ok("calc disclaimer present; no surgery cost shown", await p.eval(`document.body.innerText.includes('This calculator assumes medication prices and insurance coverage remain unchanged.') && !/surgery[^.]{0,40}\\$0/i.test(document.body.innerText)`));

// --- Module 5 FAQ + risks visible
await p.goto("life-after-surgery.html");
ok("M5: 6 benefit cards, 13 risks visible without interaction, 9 FAQs", await p.eval(`document.querySelectorAll('.benefit').length===6 && document.querySelectorAll('.risk-card li').length===13 && [...document.querySelectorAll('.risk-card li')].every(l=>l.offsetParent) && document.querySelectorAll('.faq details').length===9`));
await p.eval(`document.querySelector('.faq summary').focus()`); await p.key("Enter");
ok("M5: FAQ opens with keyboard (Enter)", await p.eval(`document.querySelector('.faq details').open`));
// --- Module 6
await p.goto("eligibility-and-suitability.html");
ok("M6: 3 stages, 10 considerations, BC links, no BMI input", await p.eval(`document.querySelectorAll('.stage').length===3 && document.querySelectorAll('.consider li').length===10 && document.querySelectorAll('.link-list a').length===3 && document.querySelectorAll('input').length===0 && !/\\bBMI\\b/.test(document.body.innerText)`));

// --- Module 7 decision aid
await p.goto("what-matters-to-you.html");
await p.eval(`document.querySelector('[data-aid] button[type=submit]').click()`);
ok("aid: no selections -> gentle message, no notes", await p.eval(`document.getElementById('notes').hidden && document.querySelector('[data-aid-status]').textContent.startsWith('Nothing is selected yet')`));
const XSS = `<img src=x onerror="window.__xss=1"><script>window.__xss=1</script> Is it "safe" & right for me?`;
await p.eval(`document.querySelector('input[value="referral"]').click(); document.querySelector('input[value="c0"]').click(); document.querySelector('input[value="c4"]').click(); document.querySelector('input[value="p3"]').click(); (()=>{const t=document.getElementById('aid-questions'); t.value=${JSON.stringify(XSS)}; t.dispatchEvent(new Event('input',{bubbles:true}))})(); document.querySelector('[data-aid] button[type=submit]').click()`);
await wait(200);
const notes = await p.eval(`({hidden:document.getElementById('notes').hidden, text:document.querySelector('[data-notes-body]').innerText, imgs:document.querySelectorAll('#notes img, #notes script').length, xss:window.__xss||0, focus:document.activeElement.id})`);
ok("aid: notes show readiness, feedback, concerns, priorities, question", !notes.hidden && notes.text.includes("I would like to discuss a possible referral.") && notes.text.includes("Referral does not commit you to surgery.") && notes.text.includes("Fear of surgical complications.") && notes.text.includes("Weight regain.") && notes.text.includes("Long-term treatment accessibility.") && notes.focus==="notes", JSON.stringify(notes));
ok("aid: patient text is escaped (no HTML/script injected)", notes.imgs===0 && notes.xss===0 && notes.text.includes('<img src=x'), JSON.stringify(notes));
ok("aid: no score / candidacy wording", !/score|you qualify|you are eligible|candidate for surgery\\b/i.test(notes.text));
// live update
await p.eval(`document.querySelector('input[value="unsure"]').click()`);
ok("aid: notes update when answers change", (await p.eval(`document.querySelector('[data-notes-body]').innerText`)).includes("I am still unsure."));
// copy via clipboard API (stubbed to capture)
await p.eval(`window.__clip=null; Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:t=>{window.__clip=t;return Promise.resolve()}}}); document.querySelector('[data-notes-copy]').click()`); await wait(100);
const clip = await p.eval(`window.__clip`);
ok("aid: copy sends full plain-text notes to clipboard", clip && clip.startsWith("MY DISCUSSION NOTES") && clip.includes("- Weight regain.") && clip.includes(XSS) && (await p.eval(`document.querySelector('[data-aid-status]').textContent`)).includes("copied"), String(clip).slice(0,200));
// fallback: clipboard rejects and execCommand fails
await p.eval(`Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:()=>Promise.reject(new Error('denied'))}}); document.execCommand=()=>false; document.querySelector('[data-notes-copy]').click()`); await wait(150);
ok("aid: copy fallback shows selectable text box", await p.eval(`!document.querySelector('[data-manual-copy]').hidden && document.getElementById('manual-copy').value.startsWith('MY DISCUSSION NOTES') && document.activeElement.id==='manual-copy'`));
// download
await p.eval(`window.__dl=null; const oc=HTMLAnchorElement.prototype.click; HTMLAnchorElement.prototype.click=function(){ if(this.download){ window.__dl={name:this.download, href:this.href}; return;} return oc.call(this)}; document.querySelector('[data-notes-download]').click()`);
const dl = await p.eval(`window.__dl && {name:window.__dl.name, blob:window.__dl.href.startsWith('blob:')}`);
ok("aid: download creates a local .txt blob file", dl && dl.name==="bariatric-surgery-discussion-notes.txt" && dl.blob, JSON.stringify(dl).slice(0,200));
// print
await p.eval(`window.__printed=0; window.print=()=>{window.__printed=document.documentElement.classList.contains('print-notes')?1:-1}; document.querySelector('[data-notes-print]').click()`);
ok("aid: print button prints notes-only view", await p.eval(`window.__printed`) === 1);
ok("aid: URL carries no answers", (await p.eval(`location.href`)) === BASE + "what-matters-to-you.html" && await p.eval(`history.length`) >= 1);
ok("aid: nothing about answers in localStorage/sessionStorage/cookies", await p.eval(`sessionStorage.length===0 && document.cookie==='' && Object.keys(localStorage).join()==='rbs-course-progress' && !localStorage.getItem('rbs-course-progress').includes('referral')`));
ok("aid: privacy statement displayed", (await p.eval(`document.body.innerText`)).includes("Your responses are processed on this device. This resource does not send your answers to Cortina Weight Medicine. You can choose whether to copy, print or share your discussion notes."));
await p.eval(`document.querySelector('[data-notes-reset]').click()`);
ok("aid: reset clears answers and notes", await p.eval(`document.getElementById('notes').hidden && document.querySelectorAll('[data-aid] input:checked').length===0 && document.getElementById('aid-questions').value==='' && document.querySelector('[data-notes-body]').textContent===''`));
// keyboard-only walk through aid
await p.goto("what-matters-to-you.html");
await p.eval(`document.querySelector('input[name=readiness]').focus()`);
await p.key(" "); await p.key("Tab"); await p.key(" "); 
const kb = await p.eval(`({r:document.querySelector('input[name=readiness]').checked, c:document.querySelector('input[name=concerns]').checked, ow:getComputedStyle(document.querySelector('input[name=concerns]:focus-visible + span')||document.body).outlineWidth})`);
ok("keyboard: Space selects radio and checkbox; focus ring visible", kb.r && kb.c && kb.ow === "3px", JSON.stringify(kb));
await p.goto("index.html"); await p.key("Tab");
ok("keyboard: first Tab reaches skip link", await p.eval(`document.activeElement.className`) === "skip");

// --- videos: nothing for patients when missing
ok("video: local preview shows dev-only placeholder, no <video>", await (async()=>{ const h = await p.send("Page.addScriptToEvaluateOnNewDocument", { source: `let __v; Object.defineProperty(window,'RBS_VIDEOS',{configurable:true,get(){return __v},set(x){x.items['surgery-treats-not-cures'].available=false; __v=x}});` }); await p.goto("life-after-surgery.html"); const r = await p.eval(`document.querySelectorAll('video').length===0 && document.querySelectorAll('.video-dev').length===1`); await p.send("Page.removeScriptToEvaluateOnNewDocument", { identifier: h.identifier }); return r; })());

// --- network: only same-origin GETs for static files
const reqs = p.requests();
const off = reqs.filter(r => !r.startsWith("GET " + BASE) && !r.startsWith("GET blob:") && !r.startsWith("GET about:") && !r.startsWith("GET data:"));
ok(`network: all ${reqs.length} requests were same-origin GETs of static files (no POST, no third party)`, off.length === 0, off.join(" | "));
// The only query string allowed is the version stamp on the site's own style and script files.
const withQ = reqs.filter(r => r.includes("?") && !/\/assets\/[a-z]+\.(css|js)\?v=[0-9a-f]{8}$/.test(r));
ok("network: no request carried a query string (other than asset version stamps)", withQ.length === 0, withQ.join("|"));
ok("console: no errors or warnings across the run", p.errors().length === 0, p.errors().join("\n"));
console.log(`\n${pass} passed, ${fail} failed`);
p.close();
