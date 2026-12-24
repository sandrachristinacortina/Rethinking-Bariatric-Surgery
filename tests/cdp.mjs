// Minimal Chrome DevTools Protocol driver (no dependencies). Node 22+.
import { spawn } from "node:child_process";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

export const BASE = "http://127.0.0.1:8765/";
const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

export async function launch(port = 9333) {
  const dir = mkdtempSync(join(tmpdir(), "rbs-chrome-"));
  const proc = spawn(CHROME, ["--headless=new", `--remote-debugging-port=${port}`, `--user-data-dir=${dir}`, "--no-first-run", "--hide-scrollbars", "about:blank"], { stdio: "ignore" });
  let info;
  for (let i = 0; i < 50; i++) {
    try { info = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json(); if (info.find(t => t.type === "page")) break; } catch {}
    await new Promise(r => setTimeout(r, 200));
  }
  const target = info.find(t => t.type === "page");
  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise(r => ws.addEventListener("open", r, { once: true }));
  let id = 0; const pending = new Map(); const events = [];
  ws.addEventListener("message", e => {
    const m = JSON.parse(e.data);
    if (m.id) { const p = pending.get(m.id); pending.delete(m.id); m.error ? p.rej(new Error(m.error.message)) : p.res(m.result); }
    else events.push(m);
  });
  const send = (method, params = {}) => new Promise((res, rej) => { pending.set(++id, { res, rej }); ws.send(JSON.stringify({ id, method, params })); });
  await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-color-scheme", value: process.env.SCHEME || "light" }, { name: "prefers-reduced-motion", value: process.env.MOTION || "no-preference" }] }); await send("Page.enable"); await send("Runtime.enable"); await send("Network.enable"); await send("Log.enable");
  const page = {
    send, events,
    async size(w, h) { await send("Emulation.setDeviceMetricsOverride", { width: w, height: h, deviceScaleFactor: 1, mobile: w < 600 }); },
    async goto(path) {
      const n = events.length;
      await send("Page.navigate", { url: path.startsWith("http") || path.startsWith("file:") ? path : BASE + path });
      for (let i = 0; i < 100; i++) { if (events.slice(n).some(e => e.method === "Page.loadEventFired")) break; await new Promise(r => setTimeout(r, 50)); }
      await new Promise(r => setTimeout(r, 250));
    },
    async eval(expr) {
      const r = await send("Runtime.evaluate", { expression: expr, returnByValue: true, awaitPromise: true });
      if (r.exceptionDetails) throw new Error("eval: " + (r.exceptionDetails.exception?.description || r.exceptionDetails.text));
      return r.result.value;
    },
    async shot(file, full = true) {
      const r = await send("Page.captureScreenshot", { format: "png", captureBeyondViewport: full });
      writeFileSync(file, Buffer.from(r.data, "base64"));
    },
    async key(key, mods = 0) {
      const code = { Tab: 9, Enter: 13, " ": 32, ArrowRight: 39, ArrowDown: 40, Escape: 27 }[key];
      const text = key === "Enter" ? "\r" : key === " " ? " " : undefined;
      await send("Input.dispatchKeyEvent", { type: "keyDown", key, windowsVirtualKeyCode: code, modifiers: mods, text });
      await send("Input.dispatchKeyEvent", { type: "keyUp", key, windowsVirtualKeyCode: code, modifiers: mods });
    },
    errors() { return events.filter(e => (e.method === "Runtime.exceptionThrown") || (e.method === "Log.entryAdded" && ["error", "warning"].includes(e.params.entry.level)) || (e.method === "Runtime.consoleAPICalled" && e.params.type === "error")).map(e => JSON.stringify(e.params).slice(0, 300)); },
    requests() { return events.filter(e => e.method === "Network.requestWillBeSent").map(e => e.params.request.method + " " + e.params.request.url); },
    close() { ws.close(); proc.kill(); }
  };
  return page;
}
