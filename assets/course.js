// Rethinking Bariatric Surgery — progressive enhancements.
// Every page can be read and navigated without JavaScript.
//
// PRIVACY: this file makes no network requests. The only thing saved on the
// device is which modules were opened and which starting pathway was chosen
// (see "Progress" below). Calculator values, reflections and decision-aid
// answers live in page memory only and are gone when the page is closed.
(function () {
  "use strict";

  var doc = document;
  var root = doc.documentElement;
  root.classList.add("js");

  function $(sel, ctx) { return (ctx || doc).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || doc).querySelectorAll(sel)); }
  function el(tag, cls, text) {
    var n = doc.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text; // textContent: patient text is never parsed as HTML
    return n;
  }

  /* ---------- Modules menu ---------- */
  var menu = $("details.menu");
  if (menu) {
    doc.addEventListener("click", function (e) {
      if (menu.open && !menu.contains(e.target)) menu.open = false;
    });
    doc.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menu.open) {
        menu.open = false;
        $("summary", menu).focus();
      }
    });
  }

  /* ---------- Progress (non-sensitive, stored on this device only) ---------- */
  var KEY = "rbs-course-progress";
  var MODULES = {
    "last-resort": "Is bariatric surgery a last resort?",
    "more-than-a-smaller-stomach": "More than a smaller stomach",
    "overlapping-biology": "Different treatments. Overlapping biology.",
    "thinking-beyond-today": "Thinking beyond today",
    "life-after-surgery": "Understanding life after bariatric surgery",
    "eligibility-and-suitability": "Eligibility is not the same as suitability",
    "what-matters-to-you": "What matters to you?"
  };
  var SLUGS = Object.keys(MODULES);
  var PATHS = ["curious", "considering"];

  function readState() {
    var s = { viewed: [], last: "", path: "" };
    try {
      var raw = JSON.parse(localStorage.getItem(KEY) || "{}");
      if (raw && Array.isArray(raw.viewed)) {
        s.viewed = SLUGS.filter(function (m) { return raw.viewed.indexOf(m) !== -1; });
      }
      if (raw && SLUGS.indexOf(raw.last) !== -1) s.last = raw.last;
      if (raw && PATHS.indexOf(raw.path) !== -1) s.path = raw.path;
    } catch (e) { /* storage unavailable or unreadable: start fresh */ }
    return s;
  }
  function writeState() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* private mode */ }
  }
  var state = readState();

  var slug = doc.body.getAttribute("data-module");
  if (slug && MODULES[slug]) {
    if (state.viewed.indexOf(slug) === -1) state.viewed.push(slug);
    state.last = slug;
    writeState();
  }

  function paintProgress() {
    var n = state.viewed.length;
    var total = SLUGS.length;
    $$("[data-progress-text]").forEach(function (t) {
      t.textContent = n + " of " + total + " modules opened";
    });
    $$("[data-progress-fill]").forEach(function (f) {
      f.style.width = (n / total * 100) + "%";
    });
    $$("[data-module-link]").forEach(function (a) {
      var seen = state.viewed.indexOf(a.getAttribute("data-module-link")) !== -1;
      a.classList.toggle("is-viewed", seen);
      var sr = $(".seen-text", a);
      if (sr) sr.textContent = seen ? " (opened)" : "";
    });
    if (state.path) doc.body.setAttribute("data-path", state.path);
    else doc.body.removeAttribute("data-path");
    $$("[data-path-card]").forEach(function (c) {
      c.classList.toggle("is-chosen", c.getAttribute("data-path-card") === state.path);
    });
    var resume = $("[data-resume]");
    if (resume) {
      var show = !!state.last && n > 0;
      resume.hidden = !show;
      if (show) {
        var link = $("[data-resume-link]", resume);
        var name = $("[data-resume-title]", resume);
        link.setAttribute("href", state.last + ".html");
        name.textContent = "Module " + (SLUGS.indexOf(state.last) + 1) + ": " + MODULES[state.last];
      }
    }
  }
  paintProgress();

  $$("[data-set-path]").forEach(function (a) {
    a.addEventListener("click", function () {
      state.path = a.getAttribute("data-set-path");
      writeState();
    });
  });

  $$("[data-reset-progress]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      state = { viewed: [], last: "", path: "" };
      try { localStorage.removeItem(KEY); } catch (e) { /* nothing was stored */ }
      paintProgress();
      var out = $("[data-reset-status]");
      if (out) out.textContent = "Your progress has been cleared from this device.";
    });
  });

  /* ---------- Module 1: reflection ---------- */
  var reflect = $("[data-reflect]");
  if (reflect) {
    var fb = $("[data-reflect-feedback]", reflect);
    reflect.addEventListener("change", function (e) {
      if (!e.target.matches('input[type="radio"]')) return;
      var item = $('[data-feedback-for="' + e.target.value + '"]', reflect);
      if (!item) return;
      fb.textContent = $("span", item).textContent;
      fb.hidden = false;
    });
  }

  /* ---------- Module 4: medication cost calculator ---------- */
  var calc = $("[data-calc]");
  if (calc) {
    var cost = $("#calc-cost"), costRange = $("#calc-cost-range");
    var cov = $("#calc-cov"), covRange = $("#calc-cov-range");
    var live = $("[data-calc-live]", calc);
    var liveTimer = null;

    var money0 = new Intl.NumberFormat("en-CA", { style: "currency", currency: "CAD", minimumFractionDigits: 0, maximumFractionDigits: 0 });
    var money2 = new Intl.NumberFormat("en-CA", { style: "currency", currency: "CAD", minimumFractionDigits: 2, maximumFractionDigits: 2 });
    var money = function (cents) {
      return (cents % 100 === 0 ? money0 : money2).format(cents / 100);
    };

    // Returns a usable number and whether the typed value was valid.
    var read = function (input, min, max) {
      var raw = String(input.value).trim();
      var n = Number(raw);
      if (raw === "" || !isFinite(n)) return { value: 0, ok: false };
      if (n < min) return { value: min, ok: false };
      if (n > max) return { value: max, ok: false };
      return { value: n, ok: true };
    };

    var update = function () {
      var c = read(cost, 0, 2000);
      var p = read(cov, 0, 100);
      var yearsInput = $('input[name="calc-years"]:checked', calc);
      var years = yearsInput ? Number(yearsInput.value) : 5;

      $("#calc-cost-err").hidden = c.ok;
      $("#calc-cov-err").hidden = p.ok;
      cost.setAttribute("aria-invalid", c.ok ? "false" : "true");
      cov.setAttribute("aria-invalid", p.ok ? "false" : "true");

      // Work in cents so the totals are exact.
      var monthlyCents = Math.round(c.value * 100);
      var without = monthlyCents * 12 * years;
      var withCov = Math.round(without * (100 - p.value) / 100);
      var diff = without - withCov;
      var annual = monthlyCents * 12;

      $("[data-out='with']", calc).textContent = money(withCov);
      $("[data-out='without']", calc).textContent = money(without);
      $("[data-out='diff']", calc).textContent = money(diff);
      $("[data-out='annual']", calc).textContent = money(annual);
      $$("[data-out='years']", calc).forEach(function (y) {
        y.textContent = years === 1 ? "1 year" : years + " years";
      });
      $("[data-bar='with'] b", calc).textContent = money(withCov);
      $("[data-bar='without'] b", calc).textContent = money(without);
      // Bars share one scale: the cost without insurance is the full width.
      $("[data-bar='with'] .bar-fill", calc).style.width = (without > 0 ? withCov / without * 100 : 0) + "%";
      $("[data-bar='without'] .bar-fill", calc).style.width = (without > 0 ? 100 : 0) + "%";

      clearTimeout(liveTimer);
      liveTimer = setTimeout(function () {
        live.textContent = "Over " + (years === 1 ? "1 year" : years + " years") +
          ": estimated cost with current insurance " + money(withCov) +
          ". Without private insurance " + money(without) +
          ". Difference " + money(diff) + ".";
      }, 700);
    };

    var link = function (num, range) {
      num.addEventListener("input", function () {
        var n = Number(num.value);
        if (num.value !== "" && isFinite(n)) range.value = n;
        update();
      });
      range.addEventListener("input", function () { num.value = range.value; update(); });
    };
    link(cost, costRange);
    link(cov, covRange);
    $$('input[name="calc-years"]', calc).forEach(function (r) { r.addEventListener("change", update); });
    calc.addEventListener("submit", function (e) { e.preventDefault(); });
    update();
  }

  /* ---------- Module 7: decision aid (in memory only) ---------- */
  var aid = $("[data-aid]");
  if (aid) {
    var notes = $("#notes");
    var notesBody = $("[data-notes-body]", notes);
    var aidStatus = $("[data-aid-status]");
    var manual = $("[data-manual-copy]");
    var created = false;

    var FEEDBACK = {
      "not-right": "It is reasonable to decide that surgery is not a treatment you wish to pursue at this time. You can revisit the information if your circumstances or preferences change.",
      "open": "You do not need to make a decision now. Discussing your concerns with your healthcare provider may help you better understand your options.",
      "serious": "You may wish to discuss your individual health circumstances, preferences and treatment goals with your healthcare provider.",
      "referral": "Ask your healthcare provider whether referral for a bariatric assessment would be appropriate. Referral does not commit you to surgery.",
      "unsure": "Feeling unsure is reasonable. You do not need to make a decision now. Talking through your questions with your healthcare provider may help."
    };

    var labelOf = function (input) { return $("span", input.parentNode).textContent.trim(); };

    var collect = function () {
      var ready = $('input[name="readiness"]:checked', aid);
      return {
        readiness: ready ? labelOf(ready) : "",
        feedback: ready ? FEEDBACK[ready.value] || "" : "",
        concerns: $$('input[name="concerns"]:checked', aid).map(labelOf),
        priorities: $$('input[name="priorities"]:checked', aid).map(labelOf),
        questions: $("#aid-questions").value.replace(/\r\n?/g, "\n").trim()
      };
    };
    var isEmpty = function (a) {
      return !a.readiness && !a.concerns.length && !a.priorities.length && !a.questions;
    };

    var asText = function (a) {
      var bullet = function (list) {
        return list.length ? list.map(function (x) { return "- " + x; }).join("\n") : "- Not answered";
      };
      return [
        "MY DISCUSSION NOTES: BARIATRIC SURGERY",
        "Prepared with the Rethinking Bariatric Surgery resource, Cortina Weight Medicine.",
        "",
        "WHERE I AM IN MY DECISION",
        a.readiness ? "- " + a.readiness : "- Not answered",
        a.feedback,
        "",
        "WHAT CONCERNS ME MOST ABOUT SURGERY",
        bullet(a.concerns),
        "",
        "WHAT MATTERS MOST TO ME WHEN CHOOSING AN OBESITY TREATMENT",
        bullet(a.priorities),
        "",
        "QUESTIONS FOR MY HEALTHCARE PROVIDER",
        a.questions || "- None written",
        "",
        "These notes are for discussion with a healthcare provider. They are not a medical assessment and do not determine whether surgery is appropriate."
      ].filter(function (line, i, all) { return !(line === "" && all[i - 1] === ""); }).join("\n") + "\n";
    };

    var render = function (a) {
      notesBody.textContent = "";
      var section = function (title, list) {
        notesBody.appendChild(el("h3", "", title));
        var ul = el("ul");
        (list.length ? list : ["Not answered"]).forEach(function (x) { ul.appendChild(el("li", "", x)); });
        notesBody.appendChild(ul);
      };
      section("Where I am in my decision", a.readiness ? [a.readiness] : []);
      if (a.feedback) notesBody.appendChild(el("p", "notes-feedback", a.feedback));
      section("What concerns me most about surgery", a.concerns);
      section("What matters most to me when choosing an obesity treatment", a.priorities);
      notesBody.appendChild(el("h3", "", "Questions for my healthcare provider"));
      notesBody.appendChild(el("p", "notes-q", a.questions || "None written"));
    };

    var say = function (msg) { aidStatus.textContent = msg; };

    var build = function (announce) {
      var a = collect();
      if (isEmpty(a)) {
        notes.hidden = true;
        created = false;
        manual.hidden = true;
        if (announce) say("Nothing is selected yet. Choose any answers above first. You can leave any question blank.");
        return null;
      }
      render(a);
      notes.hidden = false;
      created = true;
      if (announce) {
        say("Your discussion notes are ready below.");
        notes.focus();
      }
      return a;
    };

    aid.addEventListener("submit", function (e) { e.preventDefault(); build(true); });
    aid.addEventListener("input", function () { if (created) build(false); });
    aid.addEventListener("change", function () { if (created) build(false); });

    var showManual = function (text) {
      var box = $("textarea", manual);
      box.value = text;
      manual.hidden = false;
      box.focus();
      box.select();
    };

    $("[data-notes-copy]").addEventListener("click", function () {
      var a = build(false);
      if (!a) return;
      var text = asText(a);
      var done = function () { say("Your discussion notes were copied."); };
      var fallback = function () {
        showManual(text);
        var ok = false;
        try { ok = doc.execCommand("copy"); } catch (e) { ok = false; }
        if (ok) { manual.hidden = true; done(); }
        else say("Copying is not available in this browser. Your notes are in the box below. Select the text and copy it.");
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, fallback);
      } else {
        fallback();
      }
    });

    $("[data-notes-download]").addEventListener("click", function () {
      var a = build(false);
      if (!a) return;
      var text = asText(a);
      try {
        var url = URL.createObjectURL(new Blob([text], { type: "text/plain;charset=utf-8" }));
        var link = el("a");
        link.href = url;
        link.download = "bariatric-surgery-discussion-notes.txt";
        doc.body.appendChild(link);
        link.click();
        doc.body.removeChild(link);
        setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
        say("Your discussion notes were saved as a text file on this device.");
      } catch (e) {
        showManual(text);
        say("Downloading is not available in this browser. Your notes are in the box below. Select the text and copy it.");
      }
    });

    $("[data-notes-print]").addEventListener("click", function () {
      if (!build(false)) return;
      root.classList.add("print-notes");
      window.print();
    });
    window.addEventListener("afterprint", function () { root.classList.remove("print-notes"); });

    $("[data-notes-reset]").addEventListener("click", function () {
      aid.reset();
      notesBody.textContent = "";
      $("textarea", manual).value = "";
      manual.hidden = true;
      notes.hidden = true;
      created = false;
      say("Your answers have been cleared.");
      var first = $("legend", aid);
      if (first) { first.setAttribute("tabindex", "-1"); first.focus(); }
    });

    // Clear answers when the page is left, so they are not restored from history.
    window.addEventListener("pagehide", function () {
      aid.reset();
      notesBody.textContent = "";
      $("textarea", manual).value = "";
    });
  }

  // Optional reflection boxes are never saved; clear them when the page is left.
  var reflections = $$("textarea[data-memory-only]");
  if (reflections.length) {
    window.addEventListener("pagehide", function () {
      reflections.forEach(function (t) { t.value = ""; });
    });
  }

  /* ---------- Videos ---------- */
  var videos = window.RBS_VIDEOS;
  var isDev = location.protocol === "file:" || /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
  $$("[data-video]").forEach(function (slot) {
    var id = slot.getAttribute("data-video");
    var v = videos && videos.items && videos.items[id];
    if (!v) return;
    var base = videos.basePath + id;

    if (!v.available) {
      // Patients see nothing. A reminder appears only during local preview.
      if (isDev) {
        var dev = el("div", "video-dev");
        var inner = el("div");
        inner.appendChild(el("strong", "", "Video slot: " + v.title));
        inner.appendChild(el("span", "", "Shown in local preview only. Patients do not see this box. Add "));
        inner.appendChild(el("code", "", base + ".mp4"));
        inner.appendChild(el("span", "", " and set available: true in assets/videos.js."));
        dev.appendChild(inner);
        slot.appendChild(dev);
      }
      return;
    }

    var frame = el("div", "video-frame");
    var video = el("video");
    video.controls = true;
    video.preload = "none";
    video.setAttribute("playsinline", "");
    video.setAttribute("aria-label", "Video: " + v.title);
    if (v.poster) video.poster = base + ".jpg";
    var src = el("source");
    src.src = base + ".mp4";
    src.type = "video/mp4";
    var track = el("track");
    track.kind = "captions";
    track.src = base + ".vtt";
    track.srclang = "en";
    track.label = "English";
    track.default = true;
    video.appendChild(src);
    // Silent videos whose text is already on screen can set captions: false.
    if (v.captions !== false) video.appendChild(track);
    frame.appendChild(video);
    slot.appendChild(frame);
    slot.appendChild(el("figcaption", "", v.caption));

    if (v.transcript && v.transcript.length) {
      var d = el("details", "disclosure");
      d.appendChild(el("summary", "", "Read the Transcript of This Video"));
      var body = el("div", "disclosure-body");
      v.transcript.forEach(function (p) { body.appendChild(el("p", "", p)); });
      d.appendChild(body);
      slot.appendChild(d);
    }

    // If the file cannot be loaded, remove the player so no broken control is shown.
    src.addEventListener("error", function () { slot.textContent = ""; });
    video.addEventListener("error", function () { slot.textContent = ""; });
  });
})();
