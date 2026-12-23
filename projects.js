/* ───────────────────────────────────────────────────────────────────────────
   Single source of truth for the whole site.
   Cards, detail pages, sections and contact links all read from here.
   A field that is missing or empty is simply not rendered.

   TO FILL IN (leave "" until you have the value; empty slots are hidden):
   - SITE.photo           portrait for the About section (until set, a placeholder is shown)
   - SITE.links.cv        path or URL of the CV PDF
   - SITE.links.itch      itch.io profile URL
   - SITE.links.linkedin  LinkedIn URL
   - SITE.links.email     email address
   - project.video        video file URL (mp4/webm)
   - project.poster       poster image URL (until set, a generated cover is used)
   - project.gallery      [{ src, alt, width, height, caption }] screenshots
   ─────────────────────────────────────────────────────────────────────────── */

window.SITE = {
  name: "Chiara De Giorgi",
  // Portrait for the "About" section (path or URL, portrait ~4:5). Until set, a placeholder is shown.
  photo: "images/chiara-cutout.webp",
  links: {
    cv: "",
    itch: "",
    linkedin: "https://www.linkedin.com/in/degiorgi-chiara/",
    email: "chiaradg@lecceinrete.it",
  },
};

// Short introduction on the home page ("About" section). **text** = bold.
window.ABOUT = [
  "Hi! I’m **Chiara**, an **XR / Unity developer** with an MSc in Computer Engineering (Graphics and Multimedia) and a postgraduate Master in Game Design.",
  "At **Lemons in the Room** I developed **VR and mixed-reality experiences for Meta Quest** used in hospitals during treatments, including a **certified medical device**. I co-developed four projects, was the primary developer on two, and contributed to **UX and game design** on every one.",
  "Before that, as an **R&D Engineer** at BitAgorà, I explored how to bring the metaverse into the company’s business. My Master’s thesis, on body swapping in VR for job-interview training, was later **published** in IEEE Transactions on Learning Technologies, and during my Master’s I also **led and presented** a VR escape room at the Egyptian Museum of Turin.",
  "Beyond the code, I bring strong **communication**, **leadership** and **public speaking** skills, built by taking part in three Model United Nations and serving as a student representative during both my bachelor’s and master’s degrees. I thrive in **collaborative, multicultural teams**.",
];

window.SECTIONS = [
  {
    id: "lemons",
    title: "Lemons in the Room",
    notice: "Preview image for illustration only: project under NDA",
    noticeGroup: "Preview images for illustration only: projects under NDA",
    role: "Unity XR Developer · partial contribution to UX design",
    period: "03/2026–12/2026",
    tools: ["Unity 6", "C#", "OpenXR", "Meta XR SDK", "XR Interaction Toolkit", "Meta Quest", "XR Hands", "Head-gaze interaction", "Git", "Jira", "FMOD Studio"],
  },
  { id: "research", title: "Published & Exhibited VR" },
  { id: "other", title: "Other work" },
  {
    id: "jams",
    title: "Game jams",
    note: "Prototypes and demos made in a few days: quick, unpolished builds.",
    notice: "Jam prototype: built in a few days, not polished",
    noticeGroup: "Jam prototypes: built in a few days, not polished",
    noticeIcon: "bolt",
    tools: ["Unity", "C#"],
  },
];

const LEMONS_ROLE = "Unity XR Developer · partial contribution to UX design";
// Shared Lemons tools, always first and in this order; then interaction, project-specific tools, FMOD last.
const LEMONS_TOOLS = ["Unity 6", "C#", "OpenXR", "Meta XR SDK", "XR Interaction Toolkit", "Meta Quest"];

window.PROJECTS = [
  // ── Lemons in the Room ──────────────────────────────────────────────
  {
    id: "lemo", section: "lemons", tone: "gold", shape: "sphere",
    title: "Lemo", year: "2026", period: "Apr–Dec 2026",
    summary: "Certified medical device: a VR experience for adult patients on Meta Quest, focused on calm, breathing and reducing distress during treatments and long waits.",
    myRole: LEMONS_ROLE,
    role: LEMONS_ROLE,
    tools: [...LEMONS_TOOLS, "XR Hands", "Timeline / Cinemachine", "Git", "Jira", "FMOD Studio"],
    contributions: [
      "Several immersive relaxation experiences: interaction logic, state machines, motion, VFX/SFX and voice-guided narration",
      "The in-VR session exit flow",
      "Audio integration with FMOD Studio",
    ],
    video: "", poster: "images/lemo.webp", posterAlt: "An adult patient relaxing in a reclining chair with a Meta Quest headset, in a calm sunlit care room", gallery: [], links: [],
  },
  {
    id: "lemopark", section: "lemons", tone: "sand", shape: "ring",
    title: "Lemo Park", year: "2026", period: "Mar–Dec 2026",
    summary: "VR/MR experience for young patients on Meta Quest, keeping children actively engaged during treatments and care.",
    myRole: LEMONS_ROLE,
    role: LEMONS_ROLE,
    tools: [...LEMONS_TOOLS, "XR Hands", "Head-gaze interaction", "Recognissimo", "Salsa", "Timeline / Cinemachine", "Git", "Jira", "FMOD Studio"],
    contributions: [
      "Hand-tracking gestures and head-gaze interaction, with automatic switching between the two",
      "Multi-language voice commands",
      "Scene management and game-flow architecture",
      "Mini-game stations with tutorials and win/lose feedback",
      "Character systems: look-at, lip-sync and animation",
      "Cinematics and video reels for the commercial team",
      "Audio management, LOD setup and UI localization",
    ],
    video: "", poster: "images/lemopark.webp", posterAlt: "Cartoon characters from Lemo Park in a sunny park with a Ferris wheel", gallery: [], links: [],
  },
  {
    id: "cold-valley", section: "lemons", tone: "slate", shape: "cube",
    title: "Cold Valley", year: "2026", period: "Oct–Dec 2026",
    summary: "VR experience for Meta Quest used during care, designed for both adult and pediatric patients.",
    myRole: "Unity XR Developer · partial contribution to UX design · game design contribution (player embodiment)",
    role: "Unity XR Developer · partial contribution to UX design · game design contribution (player embodiment)",
    tools: [...LEMONS_TOOLS, "XR Hands", "Head-gaze interaction", "Final IK (VRIK)", "Git", "Jira", "FMOD Studio"],
    contributions: [
      "Full-body avatar with per-user calibration",
      "Support for different user postures to strengthen embodiment",
      "Custom shaders and visual effects",
    ],
    video: "", poster: "images/cold-valley.webp", posterAlt: "An adult and a child relaxing side by side in reclining chairs with Meta Quest headsets, in a calm sunlit care room", gallery: [], links: [],
  },
  {
    id: "firefly-guardians", section: "lemons", tone: "moss", shape: "sphere",
    title: "Firefly Guardians", year: "2026", period: "Jun–Dec 2026",
    summary: "Pediatric VR experience for Meta Quest, used by children during treatments; a mini-game version is part of Lemo Park.",
    myRole: LEMONS_ROLE,
    role: LEMONS_ROLE,
    tools: [...LEMONS_TOOLS, "Head-gaze interaction", "Timeline / Cinemachine", "Git", "Jira", "FMOD Studio"],
    contributions: [
      "Experience architecture and flow",
      "Mixed-reality passthrough for a safe exit",
      "Core interactions, UI and tutorial",
    ],
    video: "", poster: "images/firefly-guardians.webp", posterAlt: "Three cartoon bunnies in an enchanted forest full of fireflies", gallery: [], links: [],
  },

  // ── XR Research & Museum ────────────────────────────────────────────
  {
    id: "vr-body-swapping", section: "research", tone: "slate", shape: "cube",
    title: "Virtual Reality Body Swapping to Improve Self-Assessment in Job Interview Training",
    shortTitle: "VR Body Swapping for Job Interview Training", chipTitle: "VR Body Swapping",
    year: "2022", yearLabel: "2022 (paper 2024)",
    badge: "IEEE Transactions on Learning Technologies",
    summary: "VR job-interview training: participants answer as an avatar of themselves, then relive their answers from an external view or embodied as the recruiter, to better self-assess their communication style.",
    description: [
      "My Master’s thesis (Politecnico di Torino, with UPC Barcelona), published in IEEE Transactions on Learning Technologies (2024).",
      "A VR job-interview simulation where participants embody an avatar of themselves in three conditions: no perspective swap, external view, interviewer’s perspective.",
      "19 participants. Both the out-of-body and the interviewer’s perspective were more effective for self-assessing communication style, with high embodiment in all conditions.",
    ],
    role: "VR development · animations · application testing · part of the results analysis · thesis · co-writing the paper",
    roleCard: "VR development · animations · thesis · co-author",
    tools: ["Unity", "C#", "OpenXR", "XR Interaction Toolkit", "SteamVR", "HTC Vive Pro", "Final IK", "Blender", "Git"],
    contributions: [
      "VR development",
      "Animations",
      "Application testing",
      "Part of the results analysis",
      "Thesis",
      "Co-writing the paper",
    ],
    video: "", poster: "images/vr-body-swapping.webp", posterAlt: "First-person VR view across a desk from a virtual recruiter during a job interview",
    gallery: [
      { src: "images/vr-body-swapping-phase1.webp", width: 1594, height: 808,
        alt: "First-person view of the interviewee: the user's virtual hands on the desk, facing the virtual recruiter",
        caption: "Phase 1: the user answers the questions in first person, as the interviewee." },
      { src: "images/vr-body-swapping-phase2.webp", width: 1592, height: 808,
        alt: "External view of the office: the user's avatar answering the recruiter across the desk",
        caption: "Phase 2: the user watches themselves answering from an external point of view." },
      { src: "images/vr-body-swapping-phase3.webp", width: 1590, height: 803,
        alt: "View from the recruiter's seat: the user's avatar answering across the desk",
        caption: "Phase 3: the user watches themselves answering from the recruiter's first-person perspective." },
    ],
    links: [
      { label: "Read the paper", url: "https://ieeexplore.ieee.org/document/10380313/authors#authors" },
      { label: "Video", url: "https://www.youtube.com/watch?v=FZiW-aVfZOY" },
    ],
  },
  {
    id: "memories-of-mariette", section: "research", tone: "sand", shape: "ring",
    title: "Memories of Mariette: Journey to Hathor’s Temple",
    shortTitle: "Memories of Mariette",
    badge: "Presented at the Egyptian Museum of Turin",
    badgeIcon: "museum",
    year: "2022",
    summary: "VR escape room built specifically for a temporary exhibition on Verdi’s Aida at the Egyptian Museum of Turin, with Politecnico di Torino and Robin Studio.",
    description: [
      "VR escape room made during the university VR course specifically for a temporary exhibition on Verdi’s Aida at the Egyptian Museum of Turin, in collaboration with Politecnico di Torino and Robin Studio.",
      "The player is Amelia Edwards, an English Egyptologist who solves riddles to recover a page of Auguste Mariette’s memoirs. Mariette was the Egyptologist who wrote the original scenario of Verdi’s Aida.",
      "Presented by me at a dedicated event at the Egyptian Museum on 6 June 2022.",
    ],
    role: "Team leader of the students’ team",
    roleCard: "Team leader · VR programming · game design",
    tools: ["Unity", "C#", "Meta XR SDK (Oculus Integration)", "Meta Quest 2"],
    contributions: [
      "Team leader of the students’ team",
      "VR programming",
      "Historical research to reproduce the place and objects realistically",
      "Game design",
    ],
    video: "", poster: "images/memories-of-mariette.webp", posterAlt: "A virtual hand holding an ancient Egyptian artifact in a museum room, in VR",
    gallery: [
      { src: "images/memories-of-mariette-puzzle.webp", width: 1917, height: 815,
        alt: "A white virtual hand holding an ancient Egyptian object in a museum room with display cases",
        caption: "Interacting with objects to solve one of the puzzles." },
      { src: "images/memories-of-mariette-environment.webp", width: 1919, height: 806,
        alt: "A museum hall with columns, display cases and Egyptian statues, lit by rays of sunlight",
        caption: "The environment." },
      { src: "images/memories-of-mariette-inventory.webp", width: 1910, height: 816,
        alt: "The player's inventory: a cloth bag held open, with a key taken out of it",
        caption: "The inventory." },
    ],
    links: [
      { label: "Teaser", url: "https://youtu.be/0H53nekDN0E" },
      { label: "Event reel", url: "https://www.youtube.com/watch?v=ACE3usx07Cs" },
      { label: "Event stream (ITA)", url: "https://www.youtube.com/watch?v=j_35uUqdN1s&t=1358s" },
      { label: "Article (ITA)", url: "https://archivio-poliflash.polito.it/in_ateneo/la_realta_virtuale_del_politecnico_al_museo_egizio_per_la_mostra_sull_aida" },
    ],
  },

  // ── Game jams ───────────────────────────────────────────────────────
  {
    id: "neverending-christmas", section: "jams", tone: "moss", shape: "ring",
    title: "Neverending Christmas", year: "2025",
    event: "Spooky Game Jam 2025 · less than one week of development",
    theme: "“Trapped in Christmas Purgatory”: purgatory, time loops and the afterlife, turned into an existential Christmas",
    summary: "Jam prototype: a survival game where Santa, trapped in a Christmas time loop, hunts for the stolen gifts.",
    description: [
      "Santa’s Christmas morning keeps repeating: some presents were stolen, the children stopped believing, and their Sadness, Anger, Envy and Loss of Hope became apparitions that haunt the loop. Find the stolen gifts before the day ends, survive the emotions made flesh and break the cycle.",
      "Well received by other participants; the jam host wrote: “Using candy canes as makeshift boomerangs was genius.”",
    ],
    role: "Project Manager · game designer · developer",
    team: 7,
    tools: ["Unity", "C#", "Git"],
    video: "", poster: "images/neverending-christmas.webp", posterAlt: "Cover art of Neverending Christmas: a frightened Santa Claus holding a candy cane in front of a big ghost, in a dark forest with glowing lights", gallery: [],
    links: [
      { label: "Play on itch.io", url: "https://chyeearett.itch.io/neverending-christmas" },
    ],
  },
  {
    id: "graveity-shifter", section: "jams", tone: "slate", shape: "cube",
    title: "GRAVEity Shifter", year: "2025",
    event: "“Fail/Safe” Game Jam 2025 · less than one week of development",
    theme: "An image: an Escher-like city where people walk on walls and ceilings, with gravity pulling in every direction",
    summary: "Jam prototype: a puzzle platformer where you switch gravity to unlock and reach a portal.",
    description: [
      "The whole game, a single level, is built around switching gravity to find your way to the portal.",
      "Well received by the jam organisers and other participants.",
    ],
    role: "Project Manager · game designer · developer",
    team: 8,
    tools: ["Unity", "C#", "Git"],
    video: "", poster: "images/graveity-shifter.webp", posterAlt: "Cover art of GRAVEity Shifter: a plague-doctor character with a top hat, a scythe and a lantern in front of a full moon", gallery: [],
    links: [
      { label: "Play on itch.io", url: "https://chyeearett.itch.io/graveity-shifter" },
      { label: "Trailer", url: "https://www.youtube.com/watch?v=CVXR88-FzcA" },
    ],
  },
  {
    id: "bob-the-fluffy-wrecker", section: "jams", tone: "clay", shape: "sphere",
    title: "Bob the Fluffy Wrecker: Purrposterous Havoc",
    shortTitle: "Bob the Fluffy Wrecker",
    year: "2024",
    event: "Global Game Jam 2024 · about two days of development",
    theme: "“Make me laugh”",
    summary: "Jam prototype: a 3D third-person PC simulation where you are a cat destroying as many objects as possible while the owner is away.",
    role: "Team leader · gameplay and game design contribution",
    team: 6,
    tools: ["Unity", "C#", "Git"],
    video: "", poster: "images/bob-the-fluffy-wrecker.webp", posterAlt: "Cover art of Bob: a chubby orange cat sitting in a colourful living room", gallery: [],
    links: [
      { label: "Game page", url: "https://globalgamejam.org/games/2024/bob-fluffy-wrecker-purrposterous-havoc-7" },
    ],
  },

  // ── Other work ──────────────────────────────────────────────────────
  {
    id: "infectomon", section: "other", tone: "moss", shape: "ring",
    title: "Infectomon", year: "2025",
    context: "Internship at Whitesock · Master in Game Design",
    summary: "Gamified 2D quiz for a medical congress, opened by framing a QR code with the camera.",
    description: [
      "Gamified 2D quiz for a medical congress, used by attendees during the event.",
      "The quiz opened by framing a QR code with the camera (QR recognition included).",
    ],
    role: "Full wireframe and UI design in Figma · QR recognition · gameplay front-end in Unity (WebGL)",
    roleCard: "Wireframe & UI in Figma · QR recognition · gameplay front-end",
    tools: ["Figma", "Unity", "C#", "WebGL", "Git"],
    contributions: [
      "The whole wireframe and UI mockup, in Figma",
      "QR code recognition to open the quiz",
      "All the gameplay front-end in Unity (WebGL), including scoring and leaderboard",
    ],
    video: "", poster: "images/infectomon.webp", posterAlt: "Infectomon title art with three cartoon pathogens: a mushroom-like fungus, a virus and a honeycomb-shaped germ", gallery: [
      // Same "row" = shown side by side, sized to keep each image's proportions.
      { src: "images/infectomon-floor-sticker.webp", width: 672, height: 1195, row: 1,
        alt: "Infectomon floor sticker at the congress, with the QR code to scan to play" },
      { src: "images/infectomon-leaderboard.webp", width: 775, height: 1378, row: 1,
        alt: "The Infectomon leaderboard on a smartphone, with the players' names blurred" },
      { src: "images/infectomon-congress.webp", width: 1600, height: 1280, row: 2,
        alt: "Infectomon shown on the big screen during a session on stage at the SIMIT national congress" },
    ], links: [],
  },
  {
    id: "whispering-leaves", section: "other", tone: "moss", shape: "sphere",
    title: "Whispering Leaves", year: "2025",
    context: "Project work · Master in Game Design", team: 2,
    badge: "Details available on request", badgeIcon: "lock",
    summary: "Game concept for Meta Quest, in mixed and virtual reality: caring for your houseplants turns your home into a magical forest.",
    description: [
      "Project work for the Master in Game Design, designed in a team of 2.",
      "An XR experience between applied and casual game, where relaxation and a fantasy world grow together with the player’s plants.",
    ],
    role: "Concept · narrative design · game design and production plan (co-authored)",
    roleCard: "Concept · narrative design · game design",
    tools: [],
    contributions: [
      "The concept and the setting",
      "Narrative design: the world, its story and the roles of the characters",
      "Game design and production plan, together with the team",
    ],
    credits: "Renders: Alessandro Chiarle · Character art: Emanuele Marcantonio",
    video: "", poster: "images/wl-room.webp", posterAlt: "A living room at night turned into a magical forest: tall grass on the floor, glowing fireflies and blue and golden butterflies", gallery: [
      { src: "images/wl-room.webp", width: 1600, height: 901,
        alt: "A living room at night turned into a magical forest: tall grass on the floor, glowing fireflies and blue and golden butterflies" },
      { src: "images/wl-plant.webp", width: 1600, height: 901,
        alt: "Close-up of a glowing potted flower on a table, with butterflies and fireflies around and grass covering the floor" },
      { src: "images/wl-room-wide.webp", width: 1600, height: 901,
        alt: "Wide view of the room with grass, plants and butterflies flying near the ceiling lamps" },
      { src: "images/wl-cattivelli.webp", width: 1100, height: 727, row: 1, cutout: true,
        alt: "Concept art of two cartoon creatures: a green one with a pipe and a purple bat carrying a wilted plant" },
      { src: "images/wl-fatina.webp", width: 857, height: 1100, row: 1, cutout: true,
        alt: "Concept art of a fairy with green hair, leaf wings and a petal-shaped dress" },
      { src: "images/wl-mico.webp", width: 1008, height: 1100, row: 1, cutout: true,
        alt: "Concept art of a cheerful green gardener character with a flowered bandana, gloves and a trowel" },
    ],
    links: [{ label: "Render video", url: "https://youtu.be/CXihf55_sXM" }],
  },
  {
    id: "metaverse-rd", section: "other", tone: "plum", shape: "cube",
    title: "Metaverse R&D showcases", year: "2024", yearLabel: "2023–2024",
    context: "R&D at BitAgorà",
    summary: "Interactive environments, model optimization and visual scripting.",
    description: [
      "BitAgorà was exploring how to bring the metaverse into its core business, and I played a key role in that R&D.",
      "I chose the platform that best fit the goal at the time, Spatial.io, and was then entrusted with the two projects below, both very well received within the company.",
    ],
    role: "R&D at BitAgorà",
    roleCard: "Interactive environments · model optimization · visual scripting",
    tools: ["Unity", "Blender", "Unity Visual Scripting", "Git", "Azure DevOps"],
    parts: [
      {
        title: "MetaDev", year: "2023", team: "Team of 2",
        text: "Metaverse experience for the company’s annual convention: a series of mini-games and interactions told the rest of the company about the development team’s work during the year.",
        role: "Lead developer · concept and game design (solo) · 3D scene setup · model and texture optimization",
        tools: ["Unity", "Blender", "Unity Visual Scripting", "Git", "Azure DevOps"],
        gallery: [
          { src: "images/metadev-hub.webp", width: 1616, height: 804, alt: "Avatar in the MetaDev world, next to a futuristic tower and a curved arcade" },
          { src: "images/metadev-bot.webp", width: 1619, height: 773, alt: "Avatar at a console chatting with a bot, with the quest list on screen" },
          { src: "images/metadev-tower.webp", width: 1619, height: 805, alt: "Avatar climbing a tower through a ring of light, as part of a challenge" },
          { src: "images/metadev-track.webp", width: 1618, height: 774, alt: "Vehicle on a forked track where the player picks the path, in a mini-game" },
        ],
      },
      {
        title: "Beyond the Booth", year: "2024", team: "Solo",
        text: "Virtual showroom showing sales and solution consultants how companies from different sectors could showcase products in immersive environments. Interactions from basic to complex, plus wearables.",
        role: "Sole developer · concept and game design · 3D scene setup · model and texture optimization",
        tools: ["Unity", "Blender", "Unity Visual Scripting", "Git", "Azure DevOps"],
        gallery: [
          { src: "images/btb-hall.webp", width: 1364, height: 767, alt: "Avatar in a bright virtual showroom, at an interactive kiosk among product pedestals" },
          { src: "images/btb-sofas.webp", width: 1364, height: 767, alt: "Avatar next to two sofas in the showroom, with the prompt to sit down" },
          { src: "images/btb-wearable.webp", width: 1364, height: 767, alt: "Avatar beside a pedestal with a hat that can be worn, with the Wear prompt" },
          { src: "images/btb-portals.webp", width: 1364, height: 767, alt: "Avatar in front of house models with portals leading to other spaces" },
        ],
      },
    ],
    video: "", poster: "images/metaverse-rd.webp", posterAlt: "Low-angle view of an avatar in a yellow hoodie under a curved arcade, against a cloudy sky", gallery: [], links: [],
  },
];

/* Islands of the 3D view (the list view ignores this).
   Order = flight order. Each island shows one or more groups of projects; a group
   is a section id from SECTIONS. theme picks the island model in islands.js
   (unknown themes get a plain island). hideTitle keeps the title for screen
   readers only. Adding an island here adds it to the flight, the progress dots,
   the deep links and the 3D/List switch automatically. */
window.ISLANDS = [
  { id: "lemons", theme: "lemons", groups: ["lemons"] },
  { id: "research", theme: "research", groups: ["research"] },
  { id: "other", theme: "other", groups: ["other"] },
  { id: "jams", theme: "jams", groups: ["jams"] },
];

window.ARCHIVE = [
  {
    title: "Inside Genie’s Lamp", year: "2021",
    text: "Computer Graphics course: Blender scene with fluid, smoke, fire and cloth simulations, plus a C++/OpenGL Carrom game with collision handling.",
    role: "Core functionalities · 3D modeling · design",
    links: [{ label: "Video", url: "https://youtu.be/LupoxPUjS_Q" }],
  },
  {
    title: "Free yourself", year: "2022",
    text: "AR artwork (Unity + Vuforia) for the “Glitch” workshop by Recontemporary, exhibited in Biella. Press: La Stampa.",
    role: "Design · marker photo · AR app",
    links: [],
  },
  {
    title: "Battleship Revolution", year: "2020",
    text: "Blender fictitious commercial.",
    role: "Animation · storyboard",
    links: [{ label: "Video", url: "https://youtu.be/zIoYm3EsE0Y" }],
  },
  {
    title: "Safety-distance monitoring", year: "2020",
    text: "OpenCV/Python anti-Covid app.",
    role: "Team leader · core functionalities · UI",
    links: [{ label: "Video", url: "https://youtu.be/AdrXsMHI5hY" }],
  },
  {
    title: "Facial expressions and EEG in virtual art tours", year: "2021",
    text: "Matlab project.",
    role: "Depth-map analysis · project design",
    links: [],
  },
];

/* Skills. A plain string is a chip. An object is a skill with numbers, all worked out from the
   projects above so the two always agree:
   - tools:    the skill counts every project (or part) whose tools list one of these names;
   - projects: projects counted by hand (when the skill isn't a tool, e.g. game design). A part is
               "<project id>/<part title>", an archive entry "archive/<title>";
   - extra:    work that isn't on the site: { title, year?, count? } (count: how many projects);
   - since:    first year of continuous use, when it goes back before the site's projects (shows "since"
               and a "+" on the count, as most of that work isn't on the site).
   Years shown: "since 2022" when used every year up to now, else the real years ("2022, 2026"). */
window.SKILLS = [
  ["Engine & code", [
    { name: "Unity", tools: ["Unity", "Unity 6"] },
    { name: "C#", tools: ["C#"], extra: [
      { title: "BitAgorà web app (Blazor) · internship", year: 2023 },
      { title: "BitAgorà web apps (Blazor) · as an employee", year: 2023, count: 2 },
    ] },
    { name: "Unity Visual Scripting", tools: ["Unity Visual Scripting"] },
    { name: "C++ (academic)", projects: ["archive/Inside Genie’s Lamp"], extra: [{ title: "Advanced C++ course project", year: 2020 }] },
    { name: "Git", tools: ["Git"], since: 2017, extra: [{ title: "BitAgorà projects (Blazor and others)", count: 5 }] },
  ]],
  ["XR & animation", [
    { name: "Meta Quest", tools: ["Meta Quest", "Meta Quest 2"] },
    { name: "HTC Vive Pro", tools: ["HTC Vive Pro"] },
    { name: "OpenXR", tools: ["OpenXR"] },
    { name: "XR Interaction Toolkit", tools: ["XR Interaction Toolkit"] },
    { name: "XR Hands", tools: ["XR Hands"] },
    { name: "Meta XR SDK", tools: ["Meta XR SDK", "Meta XR SDK (Oculus Integration)"] },
    { name: "SteamVR", tools: ["SteamVR"] },
    { name: "Final IK", tools: ["Final IK", "Final IK (VRIK)"] },
    { name: "Timeline / Cinemachine", tools: ["Timeline / Cinemachine"] },
  ]],
  ["Design & tools", [
    { name: "Game design", projects: ["whispering-leaves", "cold-valley", "memories-of-mariette", "neverending-christmas", "graveity-shifter", "bob-the-fluffy-wrecker", "metaverse-rd/MetaDev", "metaverse-rd/Beyond the Booth"] },
    { name: "Narrative design", projects: ["whispering-leaves"] },
    { name: "UX design", projects: ["lemo", "lemopark", "cold-valley", "firefly-guardians", "vr-body-swapping", "memories-of-mariette", "infectomon"] },
    { name: "FMOD Studio", tools: ["FMOD Studio"] },
    { name: "Blender", tools: ["Blender"], projects: ["archive/Inside Genie’s Lamp", "archive/Battleship Revolution"] },
    { name: "Figma", tools: ["Figma"] },
    { name: "Jira", tools: ["Jira"] },
    { name: "Azure DevOps", tools: ["Azure DevOps"], extra: [{ title: "BitAgorà web apps (Blazor)", count: 3 }, { title: "Other BitAgorà projects", count: 2 }] },
  ]],
  ["Soft skills", ["Communication", "Leadership", "Public speaking"]],
  ["Languages", ["Italian · native", "English · C1", "Spanish · B2"]],
];
