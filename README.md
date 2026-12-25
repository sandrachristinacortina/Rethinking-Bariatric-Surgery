# Rethinking Bariatric Surgery

A patient education resource from Cortina Weight Medicine. It helps adults who are curious about, or considering, metabolic and bariatric surgery understand how it works and what it involves. It is educational only. It does not assess eligibility.

**Status: draft, awaiting physician review. Not published.** See `CLINICAL_CONTENT_REVIEW.md`.

## What is in this folder

| File or folder | What it is |
|---|---|
| `index.html` | Landing page: two starting pathways, module overview, sources |
| `last-resort.html` | Module 1: Is bariatric surgery a last resort? |
| `more-than-a-smaller-stomach.html` | Module 2: gut–brain diagram and anatomy illustrations |
| `overlapping-biology.html` | Module 3: surgery and medications compared |
| `thinking-beyond-today.html` | Module 4: MSP, coverage and the cost estimator |
| `life-after-surgery.html` | Module 5: benefits, risks and common questions |
| `eligibility-and-suitability.html` | Module 6: the three stages of assessment |
| `what-matters-to-you.html` | Module 7: decision aid and discussion notes |
| `assets/site.css` | Shared Cortina Weight Medicine styles, copied unchanged from the GLP-1 guide |
| `assets/course.css` | Styles for this resource only |
| `assets/course.js` | Progress, estimator, decision aid and video player |
| `assets/videos.js` | Settings for the four videos (the only file to edit when a video is ready) |
| `assets/videos/bariatric-education/` | Where video, caption and poster files go |
| `animations/` | HyperFrames source for each finished video (edit here, then re-render) |
| `_headers` | Security headers for Cloudflare Pages |
| `tests/` | Automated browser checks |
| `HYPERFRAMES_VIDEO_PLAN.md` | Storyboards for the videos (one was dropped) |
| `CLINICAL_CONTENT_REVIEW.md` | Every clinical claim, its source and what needs physician review |

It is plain HTML, CSS and JavaScript. There is no build step, framework, database or server code.

## Preview it on your computer

Open Terminal in this folder and run:

```
python3 -m http.server 8765 --bind 127.0.0.1
```

Then open <http://127.0.0.1:8765/> in a browser. Press Control-C in Terminal to stop.

Opening `index.html` by double-clicking is not recommended, because the page's security settings expect a web address.

## Web address

Each guide is its own small site, like the GLP-1 guide. Once hosted, the landing page is the site root and each module is `/<file-name>.html`. If you prefer to host it inside a larger site at `/patient-education/bariatric-surgery/`, copy the whole folder there. All links are relative, so nothing needs to change.

The pages carry a "noindex" tag so search engines do not list them. Patients reach the resource by direct link. Remove the `<meta name="robots" content="noindex">` line from each page (and the `X-Robots-Tag` line in `_headers`) if you want it to be searchable.

## Editing the words

Open the module's `.html` file in a text editor and change the text between the tags. Each module is one file.

- The module list appears in the header menu, the sidebar and the footer of every page. If you rename a module, change it in all eight HTML files and in the `MODULES` list near the top of `assets/course.js`.
- The decision-aid feedback sentences are in `assets/course.js` under `FEEDBACK`.
- After any change to clinical wording, update `CLINICAL_CONTENT_REVIEW.md`.

## Adding the HyperFrames videos

1. Export each video as MP4 and name it with its id, for example `overlapping-biology.mp4`.
2. Put it in `assets/videos/bariatric-education/` together with its captions file (`overlapping-biology.vtt`). A poster image is optional (`overlapping-biology.jpg`).
3. In `assets/videos.js`, find that video and set `available: true`. Set `poster: true` if you added a poster. Paste the narration into `transcript`, one paragraph per quoted line.
4. Preview the page and play the video with captions on.

The Module 1 video (`beyond-a-smaller-stomach`) is done. Its source is `animations/beyond-a-smaller-stomach/index.html`. To change it, edit that file and render again from inside that folder with `npx hyperframes render . -o ../../assets/videos/bariatric-education/beyond-a-smaller-stomach.mp4` (this needs FFmpeg installed), then update the transcript in `assets/videos.js` to match. This video has no sound and no subtitles (`captions: false`), because all of its text is on screen.

Only switch a video on after its file is in the folder. Until then patients see nothing in its place, and the written content is complete without it. In local preview a dashed box marks each empty video slot. Patients never see that box.

Videos never autoplay or preload, use the browser's own controls, and are served from this site only.

## How progress tracking works

The browser remembers two things on the patient's own device: which modules were opened and which starting pathway was chosen. This is saved in the browser's local storage under the name `rbs-course-progress`. "Reset My Progress" on the landing page deletes it. If the browser blocks storage, everything still works, but progress is not remembered.

## Privacy

- No login, no backend, no database, no analytics, no tracking, no third-party scripts or fonts.
- The resource never asks for a name, date of birth, health number, email, weight, BMI or insurer.
- Estimator numbers, the reflection box and decision-aid answers stay in the page's memory. They are not saved, not put in the web address and not sent anywhere. They are cleared when the patient leaves the page.
- A Content Security Policy on every page blocks the page from sending data anywhere (`connect-src 'none'`, `form-action 'none'`).
- Do not add analytics to these pages. If site-wide analytics are ever added by the host, exclude this resource.

## Updating references

Sources shown to patients are in the "Sources and Further Reading" section of `index.html`. Program links also appear in `eligibility-and-suitability.html`. When you change one, record it in `CLINICAL_CONTENT_REVIEW.md` with the date you checked it.

## Running the tests

You need Node.js 22 or newer and Google Chrome. Start the preview server (above), then in a second Terminal window:

```
node tests/interactions.test.mjs
node tests/static-and-media.test.mjs
MOTION=reduce node tests/static-and-media.test.mjs
node tests/contrast.test.mjs
SCHEME=dark node tests/contrast.test.mjs
```

Each prints PASS or FAIL lines and a total. The contrast test prints "ok" for each page.

## Publishing, once approved

1. Dr. Cortina reviews `CLINICAL_CONTENT_REVIEW.md` and the pages, and approves.
2. Merge the `feature/bariatric-surgery-education` branch into the main branch.
3. Host it the same way as the GLP-1 guide (GitHub Pages), or on Cloudflare Pages: create a project, point it at the repository, leave the build command empty and set the output folder to `/`.
4. Open the live address and run through each module once.

Nothing has been pushed, merged or deployed.


## Version stamps on the style and script files

Each page loads its four shared files with a short stamp on the end, for example `assets/course.css?v=9cc28d81`. The stamp makes browsers fetch a new copy when the file changes. Without it, a returning visitor can see a new page with an old stylesheet for a while, which makes graphics turn black and boxes disappear.

After editing `site.css`, `course.css`, `videos.js` or `course.js`, change that file's stamp in all eight pages to any new value of eight characters using only 0-9 and a-f.
