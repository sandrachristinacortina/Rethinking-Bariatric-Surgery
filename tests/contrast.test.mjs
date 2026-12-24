import { launch } from "./cdp.mjs";
const p = await launch(9335); await p.size(1280, 900);
const pages = ["index","last-resort","more-than-a-smaller-stomach","overlapping-biology","thinking-beyond-today","life-after-surgery","eligibility-and-suitability","what-matters-to-you"];
const fn = `(()=>{
 const c=document.createElement('canvas').getContext('2d',{willReadFrequently:true});
 const rgb=s=>{c.clearRect(0,0,1,1);c.fillStyle='#000';c.fillStyle=s;c.fillRect(0,0,1,1);const d=c.getImageData(0,0,1,1).data;return [d[0],d[1],d[2],d[3]/255]};
 const lum=([r,g,b])=>{const f=v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)};return .2126*f(r)+.7152*f(g)+.0722*f(b)};
 const bgOf=e=>{let stack=[];for(let n=e;n;n=n.parentElement){const b=rgb(getComputedStyle(n).backgroundColor);if(b[3]>0){stack.push(b);if(b[3]>=.999)break}}let base=[255,255,255];for(const b of stack.reverse()){base=[0,1,2].map(i=>b[i]*b[3]+base[i]*(1-b[3]))}return base};
 const out=[];
 for(const e of document.querySelectorAll('main *, header *, footer *')){
  if(!e.offsetParent) continue; const t=[...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim()); if(!t) continue;
  const cs=getComputedStyle(e); if(cs.backgroundImage!=='none') continue;
  const fg=rgb(cs.color), bg=bgOf(e); const f=[0,1,2].map(i=>fg[i]*fg[3]+bg[i]*(1-fg[3]));
  const L1=lum(f),L2=lum(bg); const r=(Math.max(L1,L2)+.05)/(Math.min(L1,L2)+.05);
  const size=parseFloat(cs.fontSize), bold=+cs.fontWeight>=700; const need=(size>=24||(size>=18.66&&bold))?3:4.5;
  if(r<need) out.push(r.toFixed(2)+' '+e.tagName+'.'+(e.className||'')+' "'+e.textContent.trim().slice(0,30)+'"');
 } return [...new Set(out)]})()`;
for (const n of pages) { await p.goto(n + ".html"); await p.eval(`document.querySelectorAll('details').forEach(d=>d.open=true)`); const r = await p.eval(fn); console.log(n, r.length ? r : "ok"); }
p.close();
