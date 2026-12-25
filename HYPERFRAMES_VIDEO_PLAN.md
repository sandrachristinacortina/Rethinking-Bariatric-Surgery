# HyperFrames Video Plan

Five short animated videos for *Rethinking Bariatric Surgery*. None has been produced. The pages are complete without them, and each video's place stays empty for patients until its file is added and switched on.

Narration below is an outline, not a final script. Final narration needs physician review before recording. See `CLINICAL_CONTENT_REVIEW.md`.

## Shared visual language (all five videos)

- **Format:** 1920 × 1080, 16:9, MP4 (H.264). Works with sound off: every key point also appears as on-screen text.
- **Palette:** site colours. Background `#f7f9fd`, ink `#16302f`, brand teal `#0a7f7a`, aqua accent `#1eeee7`, lavender `#d9e0f8`, amber `#b9772b` for food. No red for bodies or food.
- **Type:** serif headings and system sans labels, matching the site. Minimum on-screen text height about 44 px at 1080p.
- **Illustration style:** the same flat line-and-fill organ drawings used in Module 2 (rounded 2.5 px ink outlines, soft tinted fills). Organs only. No body silhouettes, faces, scales, tape measures, before-and-after figures or food shown as good or bad.
- **Recurring motifs:** amber dot = food. Teal dots travelling a dotted curve = hormonal signals. Solid teal tube = food pathway. Dashed amber tube = digestive juices. Grey tube = both together. These match the page diagrams exactly.
- **Motion:** slow and calm. Ease in and out, no flashing, no fast cuts, nothing that flashes more than three times a second. Hold each labelled frame at least 2 seconds.
- **Language:** people-first, Canadian spelling, Grade 6–8. No medication brand names. No numbers for weight, risk or wait times. No "last resort", "failed", "cure" (except in "does not cure").
- **Closing card (all videos):** "General education. Not a substitute for individual medical advice." with the Cortina Weight Medicine logo.

## Captions and transcripts (all five videos)

- One WebVTT file per video, English, named `<id>.vtt`. Captions carry all narration and name any meaningful sound.
- Cues of one or two lines, about 32 characters per line, on screen at least 1.5 seconds, placed so they do not cover labels.
- The transcript is the words of the video only: the narration, or the on-screen text for a silent video. Do not describe the pictures. Paste it into `assets/videos.js`.
- If a video has no narration, the `.vtt` file still exists and describes the on-screen text.

---

## 1. `beyond-a-smaller-stomach`

> **Status: produced.** The finished video differs from the outline below. It is 54 seconds, silent with on-screen text, shows a before-and-after surgery comparison of gut-to-brain signals, and ends with a scene on GLP-1 injections mimicking the same fullness signals. The source of truth is `animations/beyond-a-smaller-stomach/index.html`.

- **Module:** 1, Is bariatric surgery a last resort?
- **Duration:** 45 seconds
- **Learning objective:** The viewer understands that surgery is now understood as a metabolic treatment, not only a way of limiting how much a person can eat.

**Narration outline**
1. For a long time, bariatric surgery was explained in one way: a smaller stomach holds less food.
2. That is part of the story, but not all of it.
3. We now know surgery also changes the signals between the digestive system and the brain.
4. Those signals help regulate appetite, fullness and metabolic health.
5. Surgery is a treatment for a chronic disease. It is not a measure of how hard someone has tried.

**Storyboard**

| Time | Scene | On-screen label |
|---|---|---|
| 0–8 s | A simple stomach outline. A bracket shows its size. | "The old explanation: a smaller stomach" |
| 8–14 s | The bracket fades. The word "only?" appears beside it. | "Part of the story" |
| 14–28 s | Camera widens to show stomach, small intestine and brain. Teal signal dots begin travelling from gut to brain. | "Signals between gut and brain" |
| 28–38 s | Three plain tiles fade in beside the diagram. | "Appetite" · "Fullness" · "Metabolic health" |
| 38–45 s | Diagram settles. Takeaway text, then closing card. | "A treatment, not a measure of effort" |

- **Illustrations needed:** stomach; stomach + small intestine + brain (reuse Module 2 gut–brain drawing).
- **Animation direction:** one continuous widening move from 8 s to 20 s. Signal dots loop slowly.
- **Clinical accuracy:** do not suggest restriction plays no part. Do not show obesity as a missing hormone. Do not show any person or body shape.
- **Files:** `beyond-a-smaller-stomach.mp4`, `.vtt`, optional `.jpg`.

---

## 2. `gut-brain-conversation`

> **Status: dropped.** Its slot was removed from Module 2 at Dr. Cortina's request; the Module 1 video covers this topic. The outline below is kept for reference only.

- **Module:** 2, More than a smaller stomach
- **Duration:** 60 seconds
- **Learning objective:** The viewer can describe, in simple terms, that the gut releases hormones after a meal that signal the brain, and that surgery can change this signalling.

**Narration outline**
1. Your digestive system does more than digest food. It also sends messages to your brain.
2. When food arrives, cells in the intestine release hormones. Two examples are GLP-1 and PYY.
3. These hormones help your brain recognize that you have eaten, and they influence when you feel satisfied.
4. Bariatric surgery changes how food travels through the digestive system.
5. For many people, these fullness-related signals after a meal become stronger.
6. How much they change differs by procedure and from person to person.
7. This is one reason the effects of surgery extend beyond stomach size.

**Storyboard**

| Time | Scene | On-screen label |
|---|---|---|
| 0–8 s | Gut–brain drawing, still. | "Your gut talks to your brain" |
| 8–20 s | Amber food dot travels down the esophagus into the stomach, then the small intestine. | "Food arrives" |
| 20–32 s | Teal dots rise from the intestine along the dotted curve to the brain. | "Fullness signals, for example GLP-1 and PYY" |
| 32–36 s | Soft wipe. | "After surgery" |
| 36–50 s | Same drawing with a changed stomach. Food dot travels. More teal dots travel the curve. | "For many people, signals become stronger" |
| 50–56 s | Hold. | "Responses vary by procedure and by person" |
| 56–60 s | Closing card. | "Simplified illustration" |

- **Illustrations needed:** gut–brain drawing in two states (before; after, with a narrower stomach as one example).
- **Animation direction:** identical framing in both halves so the only difference is the stomach shape and the number of dots. Before: three dots. After: six dots.
- **Clinical accuracy:** hormones are "examples", not the whole mechanism. Say "can change" and "for many people". Do not state that low hormones cause obesity. Do not claim the hormone change is the proven cause of weight change. Include "simplified illustration" on screen.
- **Files:** `gut-brain-conversation.mp4`, `.vtt`, optional `.jpg`.

---

## 3. `sleeve-versus-bypass`

> **Status: produced.** The finished video differs from the outline below. It is titled "Sleeve, Bypass and SADI-S", runs 96 seconds, is silent with on-screen text, and shows four drawings in turn: before surgery, sleeve gastrectomy, Roux-en-Y gastric bypass and SADI-S. After each procedure it shows the hormone changes and the average percentage of body weight lost. Source: `animations/sleeve-versus-bypass/index.html`.

- **Module:** 2, More than a smaller stomach
- **Duration:** 60 seconds
- **Learning objective:** The viewer can tell the two procedures apart in outline, and knows both change signalling as well as anatomy.

**Narration outline**
1. Two common bariatric procedures are sleeve gastrectomy and Roux-en-Y gastric bypass.
2. In a sleeve gastrectomy, a large portion of the stomach is removed. A narrower, sleeve-shaped stomach remains. The intestines are not rerouted.
3. In a gastric bypass, a small stomach pouch is created and connected to a different part of the small intestine.
4. Food takes a new route. The rest of the stomach is not removed. It stays in place and still makes digestive juices, which rejoin the food lower down.
5. The anatomy is different, but both procedures change hormonal and metabolic signalling.
6. A bariatric team can explain which procedures a program offers and which may be appropriate for a person.

**Storyboard**

| Time | Scene | On-screen label |
|---|---|---|
| 0–6 s | Digestive tract before surgery. | "Before surgery" |
| 6–24 s | Outer portion of the stomach changes to a dashed outline and fades back. Sleeve remains. Amber dot follows the usual route. | "Sleeve gastrectomy" · "Portion removed" · "Intestines not rerouted" |
| 24–28 s | Reset to the before-surgery drawing. | — |
| 28–48 s | Small pouch separates. Teal food limb connects to it. Bypassed stomach turns amber with a dashed outline. Amber dot follows the food pathway. Small amber dashes travel the juices pathway and meet the food at the join. | "Gastric bypass" · "Small pouch" · "Bypassed stomach stays in the body" · "Food" · "Digestive juices" · "They meet here" |
| 48–56 s | Both final drawings side by side, each with teal signal dots rising. | "Different anatomy. Overlapping effects." |
| 56–60 s | Closing card. | "Simplified illustration" |

- **Illustrations needed:** the three Module 2 anatomy drawings (before, sleeve, bypass), layered for animation.
- **Animation direction:** show results, not steps. No instruments, hands, cutting lines, staplers or incisions.
- **Clinical accuracy:** the bypassed stomach must remain visible throughout and be labelled as staying in the body. Keep the food path, the juices path and the shared channel visually distinct by pattern as well as colour. Do not rank the procedures. Do not give outcomes or risks by number.
- **Files:** `sleeve-versus-bypass.mp4`, `.vtt`, optional `.jpg`.

---

## 4. `overlapping-biology`

> **Status: produced.** The finished video is titled "Different Treatments. Overlapping Biology.", runs 62 seconds and is silent with on-screen text. It follows the outline below, with a short opening scene introducing GLP-1 and a scene on using medication before, after or instead of surgery. Source: `animations/overlapping-biology/index.html`.

- **Module:** 3, Different treatments. Overlapping biology.
- **Duration:** 45–60 seconds
- **Learning objective:** The viewer understands that surgery and incretin-based medications reach some of the same appetite-regulating pathways, without being the same treatment.

**Narration outline**
1. Surgery and medication are different treatments. But they share some biology.
2. GLP-1 is a natural hormone involved in appetite regulation and blood sugar control.
3. After certain bariatric procedures, the body can release more of it after meals.
4. GLP-1-based medications activate the same receptor pathway through medication.
5. So both can influence appetite, fullness and metabolic health.
6. They are not identical. Surgery produces other anatomical, hormonal and metabolic changes that medications do not fully reproduce.
7. Both are legitimate treatments. Some people use medication before surgery, after surgery or instead of surgery.

**Storyboard**

| Time | Scene | On-screen label |
|---|---|---|
| 0–8 s | Two cards at the top of the frame. | "Bariatric surgery" · "Incretin-based obesity medications" |
| 8–22 s | A line grows down from each card. Left line carries teal dots from a small gut icon. Right line carries teal dots from a plain dose icon (a simple circle, no pen or pill brand shape). | "Changes the body's own signalling" · "Activates specific receptor pathways" |
| 22–36 s | The two lines converge on one panel. Three pills appear. | "Appetite regulation" · "Earlier fullness" · "Improved metabolic health" |
| 36–48 s | The surgery line thickens and shows three extra small strands that do not reach the shared panel. | "Surgery also changes anatomy and other signals" |
| 48–56 s | Both cards pulse once, equal size. | "Different approaches. Same chronic disease." |
| 56–60 s | Closing card. | — |

- **Illustrations needed:** two cards, converging lines, shared-effects panel (reuse the Module 3 layout).
- **Animation direction:** keep both branches the same visual weight until 36 s. Do not make one look bigger or better.
- **Clinical accuracy:** no medication names, devices or brand colours. Say "some of the same pathways", never "the same effect". Do not suggest one can replace the other.
- **Files:** `overlapping-biology.mp4`, `.vtt`, optional `.jpg`.

---

## 5. `surgery-treats-not-cures`

> **Status: produced.** The finished video runs 60 seconds and is silent with on-screen text. It follows the outline below: a path of care with markers for surgery, vitamins and minerals, bloodwork, medical follow-up and additional treatment if needed. Source: `animations/surgery-treats-not-cures/index.html`.

- **Module:** 5, Understanding life after bariatric surgery
- **Duration:** 45 seconds
- **Learning objective:** The viewer understands that obesity care continues after surgery, and that needing further treatment is not a personal failure.

**Narration outline**
1. Bariatric surgery is an effective treatment for obesity. It is not a cure.
2. Obesity is a chronic disease, and care continues after surgery.
3. That care includes lifelong vitamins and minerals, bloodwork and medical follow-up.
4. Over time, weight and health can change. If concerns return, that may mean more treatment is needed. It is not a personal failure.
5. Some people benefit from obesity medication after surgery. Treatments can be used together when appropriate.

**Storyboard**

| Time | Scene | On-screen label |
|---|---|---|
| 0–8 s | A horizontal path with a single marker. | "Surgery" |
| 8–18 s | The path continues past the marker. It does not end. | "Care continues" |
| 18–30 s | Three markers appear along the path. | "Vitamins and minerals" · "Bloodwork" · "Follow-up" |
| 30–40 s | The path rises gently. A fourth marker joins it and the path continues level. | "Additional treatment, if needed" · "Not a personal failure" |
| 40–45 s | Takeaway, then closing card. | "Surgery treats. It does not cure." |

- **Illustrations needed:** a path line with round markers and four small icons (capsule outline, test tube, calendar, plus sign).
- **Animation direction:** the path is a timeline of care, not a weight graph. Do not label an axis with weight, and do not draw it as a chart.
- **Clinical accuracy:** no numbers for weight change or regain. "Some people", not "most". Do not imply medication is expected for everyone. Wording on medication after surgery is flagged for physician review (item 2 in the review file).
- **Files:** `surgery-treats-not-cures.mp4`, `.vtt`, optional `.jpg`.

---

## Adding a finished video to the site

1. Export from HyperFrames as MP4, 1920 × 1080. Name it with the id above.
2. Write the captions as `<id>.vtt`. Optionally export a still frame as `<id>.jpg` for the poster.
3. Put the files in `assets/videos/bariatric-education/`.
4. Open `assets/videos.js`. For that video set `available: true`, set `poster: true` if you added a poster, and paste the transcript into `transcript` as one quoted paragraph per line:

   ```js
   "gut-brain-conversation": {
     title: "The Gut–Brain Conversation",
     caption: "…",
     available: true,
     poster: true,
     transcript: [
       "Your digestive system does more than digest food.",
       "It also sends messages to your brain."
     ]
   },
   ```

5. Preview the module. Check that the video plays, captions show, the transcript opens and nothing autoplays.

The player is already on each module page at the right spot (`<figure class="video-slot" data-video="…">`). No HTML changes are needed.
