/* =====================================================================
   GALLERY DATA  -  THE ONLY FILE FOR EDIT TO ADD PHOTOS / VIDEOS
   ---------------------------------------------------------------------
   The FIRST item of each list is the one shown on the portfolio card.
   (for putting best photo / and best video on top.)

   ADD A PHOTO (3 steps)
   1. Put the image in:  assets/gallery/photos/
      (tip: max 1600px wide, JPG, under 400 KB)
   2. Copy ONE line below and change the file name + title.
   3. Save, commit, push. Done.

   ADD A VIDEO (YouTube unlisted)
   1. Upload to YouTube as "Unlisted".
   2. Copy the video ID from the link:
        https://www.youtube.com/watch?v=  dQw4w9WgXcQ   <- this part
        https://youtu.be/                 dQw4w9WgXcQ   <- or this part
   3. Copy ONE line below and paste the ID.

   Optional field:  illustration: true  -> shows an "Illustration" badge
   (use it for any picture that is NOT your own work photo).
   ===================================================================== */

var PHOTOS = [
  // To use the examples: delete the two slashes (//) at the start of the line.
  { src: "assets/gallery/photos/pipe-6g-01.WEBP", title: "6G pipe welding", caption: "practice SMAW filling after open-root & hot pass" },
  { src: "assets/gallery/photos/pipe-for-weld.webp", title: "4.5 inch pipe ready for 6G weld", caption: "4.5 inch pipe, 7 mm wall thickness, 2.3 mm root gap, 37.5° bevel. Bevel width = tan(37.5°) × (wall thickness − root face) fit-up ready for 6G weld!" },
  { src: "assets/gallery/photos/welded-2-pipes-cap-view.png", title: "Completed pipe butt joints - cover passes", caption: "Two completed SMAW butt joints on pipe coupons, with even, well-tied-in cover passes and no visible undercut or spatter on the surface." },
  { src: "assets/gallery/photos/rootpass-weld.webp", title: "Open-root penetration bead (inside view)", caption: "Internal root bead of an open-root pipe joint, showing uniform penetration and consistent bead width around the bore." },
  // { src: "assets/gallery/photos/pipe-6g-01.", title: "6G pipe welding", caption: "SMAW open-root practice" },
  // { src: "assets/gallery/photos/steel-frame.jpg", title: "Steel frame", caption: "Fabrication work" },
];

var VIDEOS = [
  { id: "1N48jyE891I", title: "6G practice", caption: "Practicing a 6G weld and finishing a full electrode in one go. Check out my technique!" },
  { id: "ClFEY-W2DLM", title: "Root pass and cap pass - full weld", caption: "The full weld in 6G position on one pipe, from the open-root pass to the cap pass, without commentary" },
  { id: "zjrd-5mDrrg", title: "Walkthrough of my welded pipe coupons", caption: "I welded these two pipes using advanced 6G position, root /hot / fill / cap, and then finally clean and shiny cap-face, checkout my final result!" },
  // { id: "YOUR_YOUTUBE_ID", title: "6G practice", caption: "Open-root pass" },
];
