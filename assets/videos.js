/* Rethinking Bariatric Surgery — video settings.
   One entry per HyperFrames video. This is the only file to edit when a video is ready.

   To publish a video:
     1. Put <id>.mp4 and <id>.vtt (captions) in assets/videos/bariatric-education/.
        An optional poster image goes in the same folder as <id>.jpg.
     2. Below, set available: true, set poster: true if you added a poster,
        and paste the full narration into transcript (one paragraph per array item).
        The transcript is the words of the video only. Do not describe the pictures.
        For a silent video with its text on screen, add captions: false and skip the .vtt file.

   While available is false, patients see nothing in the video's place.
   The written content on each page is complete without the videos. */
window.RBS_VIDEOS = {
  basePath: "assets/videos/bariatric-education/",
  items: {
    "beyond-a-smaller-stomach": {
      title: "Beyond a Smaller Stomach",
      caption: "How the understanding of bariatric surgery has changed. 54 seconds, no sound.",
      available: true,
      poster: true,
      captions: false, // no sound, and all text is on screen, so no subtitles are shown
      transcript: [
        "Beyond a Smaller Stomach. A new way to understand an established treatment.",
        "The old explanation: a smaller stomach holds less food. That is part of the story. But not all of it.",
        "Before surgery: after a meal, the gut sends signals to the brain. Hormones help the brain recognize that you have eaten.",
        "After surgery: for many people, these signals become stronger. Surgery changes the conversation between gut and brain. Responses vary by procedure and person.",
        "Why it matters: these signals help regulate appetite, fullness and metabolic health.",
        "Today's medications: GLP-1 injections mimic these same fullness signals. Bariatric surgery changes the body's own fullness hormones. GLP-1 injections copy those hormones as a medication. In a way, these medications aim to re-create part of what surgery does.",
        "Surgery is a treatment. Not a measure of how hard someone has tried.",
        "General education. Not a substitute for individual medical advice."
      ]
    },
    "sleeve-versus-bypass": {
      title: "Sleeve, Bypass and SADI-S",
      caption: "How three procedures change the digestive system, hormones and weight. 96 seconds, no sound.",
      available: true,
      poster: true,
      captions: false, // no sound, and all text is on screen, so no subtitles are shown
      transcript: [
        "Sleeve, Bypass and SADI-S. How three procedures change the digestive system.",
        "Before surgery: food travels through the stomach, then the small intestine. Along the way, the gut sends fullness signals to the brain.",
        "Sleeve gastrectomy: a large part of the stomach is removed. A narrow, sleeve-shaped stomach remains. The intestines are not rerouted.",
        "Sleeve gastrectomy, how it works: ghrelin, the hunger hormone, falls. 20 to 25% of body weight lost, on average.",
        "Roux-en-Y gastric bypass: a small pouch is joined to a lower part of the small intestine. The bypassed stomach stays in the body. Its digestive juices rejoin the food lower down.",
        "Gastric bypass, how it works: GLP-1 and PYY, fullness hormones, rise strongly after meals. Ghrelin, the hunger hormone, is not lowered in the same way. Less is absorbed: food bypasses part of the small intestine. 25 to 35% of body weight lost, on average.",
        "SADI-S: a sleeve, plus one new connection lower in the small intestine. Food bypasses a long section of intestine. Digestive juices join it further down.",
        "SADI-S, how it works: GLP-1 and PYY, fullness hormones, rise strongly after meals, similar to gastric bypass. Ghrelin, the hunger hormone, falls. Much less is absorbed: food bypasses a long section of intestine. 30 to 40% of body weight lost, on average. A newer procedure, but part of bariatric practice for over 10 years.",
        "Different anatomy. Each one also changes the signals between gut and brain.",
        "A bariatric care team can explain which procedures a program offers.",
        "Weight-loss figures are averages. Individual results vary.",
        "General education. Not a substitute for individual medical advice."
      ]
    },
    "overlapping-biology": {
      title: "Different Treatments. Overlapping Biology.",
      caption: "How surgery and newer obesity medications connect. 62 seconds, no sound.",
      available: true,
      poster: true,
      captions: false, // no sound, and all text is on screen, so no subtitles are shown
      transcript: [
        "Different Treatments. Overlapping Biology. How surgery and newer obesity medications connect.",
        "Start with one hormone: GLP-1 is a natural hormone. It is involved in appetite regulation and blood sugar control.",
        "Two pathways. Shared effects. Bariatric surgery can increase the body's own GLP-1 after meals. GLP-1-based medications activate the same receptor pathway.",
        "Shared effects: appetite regulation, earlier fullness, improved metabolic health.",
        "Overlapping. Not identical. Surgery also brings anatomical changes, other hormonal changes and other metabolic changes. Surgery produces additional changes that medications do not fully reproduce.",
        "Both are legitimate treatments for obesity. Some people use medication before surgery, after surgery or instead of surgery.",
        "Different approaches. Same chronic disease.",
        "General education. Not a substitute for individual medical advice."
      ]
    },
    "surgery-treats-not-cures": {
      title: "Surgery Treats. It Does Not Cure.",
      caption: "Why care continues after bariatric surgery. 60 seconds, no sound.",
      available: true,
      poster: true,
      captions: false, // no sound, and all text is on screen, so no subtitles are shown
      transcript: [
        "Surgery Treats. It Does Not Cure. Why care continues after bariatric surgery.",
        "Bariatric surgery is an effective treatment for obesity.",
        "It is not a cure. Care continues.",
        "Care after surgery includes: vitamins and minerals, bloodwork, medical follow-up.",
        "Weight and health can change over time. Additional treatment, if needed. Some people benefit from obesity medication after surgery. Treatments can be used together when appropriate.",
        "If weight-related health concerns return, more treatment may be needed. It is not a personal failure.",
        "Surgery treats. It does not cure. Obesity is a chronic disease, and care continues.",
        "General education. Not a substitute for individual medical advice."
      ]
    }
  }
};
