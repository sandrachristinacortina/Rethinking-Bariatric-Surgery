/* Rethinking Bariatric Surgery — video settings.
   One entry per HyperFrames video. This is the only file to edit when a video is ready.

   To publish a video:
     1. Put <id>.mp4 and <id>.vtt (captions) in assets/videos/bariatric-education/.
        An optional poster image goes in the same folder as <id>.jpg.
     2. Below, set available: true, set poster: true if you added a poster,
        and paste the full narration into transcript (one paragraph per array item).

   While available is false, patients see nothing in the video's place.
   The written content on each page is complete without the videos. */
window.RBS_VIDEOS = {
  basePath: "assets/videos/bariatric-education/",
  items: {
    "beyond-a-smaller-stomach": {
      title: "Beyond a Smaller Stomach",
      caption: "How the understanding of bariatric surgery has changed. About 45 seconds.",
      available: false,
      poster: false,
      transcript: []
    },
    "gut-brain-conversation": {
      title: "The Gut–Brain Conversation",
      caption: "How hormones from the digestive system communicate with the brain after a meal. About 60 seconds.",
      available: false,
      poster: false,
      transcript: []
    },
    "sleeve-versus-bypass": {
      title: "Sleeve and Bypass",
      caption: "How two procedures change anatomy, and the effects they share. About 60 seconds.",
      available: false,
      poster: false,
      transcript: []
    },
    "overlapping-biology": {
      title: "Overlapping Biology",
      caption: "Two treatment pathways that reach some of the same appetite-regulating systems. About 45 to 60 seconds.",
      available: false,
      poster: false,
      transcript: []
    },
    "surgery-treats-not-cures": {
      title: "Surgery Treats. It Does Not Cure.",
      caption: "Why obesity care continues after surgery. About 45 seconds.",
      available: false,
      poster: false,
      transcript: []
    }
  }
};
