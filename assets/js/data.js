/* ============================================================
   GRAPHICO STUDIO — Learning Path for Roaa Mohamed
   Junior to Mid-level · 3D, UI/UX, Photoshop design, creative direction
   Edit this file to change the path. Nothing is hard-coded in the HTML.
   ============================================================ */

const PROGRAM = {
  title: 'Graphico Studio — Learning Path',
  startDate: '2026-12-13',
  days: 120,
  ranks: ['Junior', 'Mid-level', 'Senior'],
  cap: 'Four months, free video courses only.'
};

const DIVISIONS = {
  kinetic: {
    id: 'kinetic',
    name: 'Motion Team',
    short: 'Motion',
    role: 'Video editing, animation and AI production',
    color: '#22E0F0',
    creed: 'Work that moves — video, animation and AI production.'
  },
  forge: {
    id: 'forge',
    name: 'Design Team',
    short: 'Design',
    role: 'Graphic design, branding and AI production',
    color: '#F76302',
    creed: 'Work that holds still — graphic design, branding and AI production.'
  }
};

/* ---------- SHARED CORE — everyone takes these ---------- */
const CORE_MISSIONS = [
  {
    id: 'core-01', code: 'CORE-01', hours: 3, origin: 'deck', type: 'video',
    title: 'The New AI Workflow',
    source: 'Freepik Spaces — "This New AI Workflow Replaces Prompting"',
    url: 'https://www.youtube.com/watch?v=xG7fACIFSGk',
    duration: '1 session',
    objective: 'Stop writing prompts. Start building node graphs you can re-run, version and hand to someone else.',
    deliverable: 'One Space rebuilt from a real brief you already shipped — same output, node-based.',
    criteria: ['The graph runs twice and gives a controllable result', 'You can explain every node to a teammate', 'No manual re-prompting between versions']
  },
  {
    id: 'core-02', code: 'CORE-02', hours: 2, origin: 'deck', type: 'video',
    title: 'Every Node Explained — Part I',
    source: 'Magnific AI Tutorial (Freepik Spaces)',
    url: 'https://www.youtube.com/watch?v=52WhUjkmsTk',
    duration: '1 session',
    objective: 'Learn what each node actually does instead of guessing which one to drag in.',
    deliverable: 'A one-page node cheatsheet in your own words, shared with the team.',
    criteria: ['Every node named with its real use case', 'At least 3 nodes you had never used before', 'Posted to the team channel']
  },
  {
    id: 'core-03', code: 'CORE-03', hours: 3, origin: 'deck', type: 'video',
    title: 'Every Node Explained — Part II',
    source: 'Magnific AI Tutorial (Freepik Spaces)',
    url: 'https://www.youtube.com/watch?v=FdLRSKxkA6k',
    duration: '1 session',
    objective: 'Chain nodes into a production pipeline: input, control, upscale, output.',
    deliverable: 'One reusable Space template the whole team can open and run.',
    criteria: ['Named and documented', 'Works on someone else’s brief without edits', 'Handles at least 2 aspect ratios']
  },
  {
    id: 'core-04', code: 'CORE-04', hours: 8, origin: 'deck', type: 'course',
    title: 'Typography & Visual Hierarchy',
    source: 'Graphic Design Course — Before & After Edition',
    url: 'https://www.youtube.com/watch?v=Tm25IxJQPWM&list=PL-c9Rq56P4Kln7CVqo4UY85zElYfW6_2j&index=3',
    duration: '2 weeks',
    objective: 'Understand text hierarchy and its proper application in design. (Deck objective, verbatim.)',
    deliverable: 'Take 3 of your own old deliverables and redo the hierarchy only — no new art, no new colour.',
    criteria: ['Three levels of hierarchy readable in 2 seconds', 'Type scale is deliberate, not default', 'Before/after posted for review']
  },
  {
    id: 'core-05', code: 'CORE-05', hours: 6, origin: 'deck', type: 'video',
    title: 'Manipulation — Back to REAL Art',
    source: 'Spider-Man Poster Design Without AI (Photoshop manipulation)',
    url: 'https://www.youtube.com/watch?v=b1QoecESJJE',
    duration: '1 week',
    objective: 'Understand the tools and techniques, whether using manual or AI-based methods. (Deck objective, verbatim.)',
    deliverable: 'One poster built manually, then the same concept rebuilt with AI. Compare cost, time and control.',
    criteria: ['Manual version has real masking and light logic', 'You can say where AI helped and where it lied', 'Both versions presented side by side']
  },
  {
    id: 'core-06', code: 'CORE-06', hours: 6, videos: [{ id: '2QTHs7QSR9o', title: "Color Theory for Beginners (free course)", by: "Envato Tuts+" }, { id: 'Tznnrjkhp7E', title: "Color Theory for Graphic Design: How to Choose Better Colors", by: "4 The Creatives" }, { id: '8N_TW6q5-Bw', title: "Color Theory Masterclass 2026", by: "Saurabh Saini" }], origin: 'added', type: 'practice',
    title: 'Colour Theory & Application',
    source: 'Internal — built for the Learning Track',
    url: '',
    duration: '2 weeks',
    objective: 'Colour is one of the three learning tracks. This course gives it a concrete, defensible system rather than instinct.',
    deliverable: 'A palette system for one live account: primary, secondary, neutrals, and the rule for when each is used.',
    criteria: ['Contrast checked, not eyeballed', 'A written rule for every colour', 'Applied to 3 deliverables without changing the palette']
  },
  {
    id: 'core-07', code: 'CORE-07', hours: 2, videos: [{ id: 'cJrpeLgW_Wc', title: "10 Questions to Ask a Client Before Creating a Design Brief", by: "WebFX" }, { id: '2txi9YNAyjc', title: "16 Client Project Questions for Graphic Designers", by: "Graphic Design How To" }, { id: 'eHi_Y64tiYE', title: "Anatomy of a Strong Graphic Design Brief", by: "Gareth David Studio" }, { id: 'NGnSnGUB1vs', title: "How to Nail Your Design Brief", by: "Digisnapsss" }], origin: 'added', type: 'practice',
    title: 'Reading The Brief',
    source: 'Internal — Osolutions workflow',
    url: '',
    duration: '3 days',
    objective: 'Revision rounds usually trace back to the brief, not the design. Sharpen the brief and the rounds drop.',
    deliverable: 'For your next 3 briefs: write the goal, the audience, the one thing that must be understood, and the 2 questions you still need answered — before opening any software.',
    criteria: ['Written before execution, not after', 'Questions sent to the account owner', 'Revision rounds counted and compared']
  },
  {
    id: 'core-08', code: 'CORE-08', hours: 3, videos: [{ id: '_WyYr1p1XVk', title: "How to Present Design So Clients Say YES", by: "Flux Academy" }, { id: 'RJEINa1G1cQ', title: "How to Present Logo Concepts to Clients", by: "Megan Weeks" }], origin: 'added', type: 'practice',
    title: 'Present Your Work',
    source: 'Internal — Osolutions workflow',
    url: '',
    duration: '1 week',
    objective: 'Work that cannot be explained gets rewritten by whoever speaks loudest in the room.',
    deliverable: 'Present one project in 3 minutes: the goal, the direction, why this one and not the other.',
    criteria: ['Starts with the client goal, not the software', 'One reason per decision', 'Handles one objection without redesigning live']
  },
  {
    id: 'core-09', code: 'CORE-09', hours: 3, videos: [{ id: 'fcoMDIn52pE', title: "How to Give Better Design Feedback", by: "Superside" }, { id: 'JcqG3dILKZY', title: "How to Give a Professional Design Critique", by: "Lindsay Marsh" }, { id: 'F-sGQ1rM6Bw', title: "How to Give Design Feedback", by: "Jesse Showalter" }], origin: 'added', type: 'practice',
    title: 'The Critique Protocol',
    source: 'Internal — feedback process (deck: "a clear feedback process")',
    url: '',
    duration: 'Ongoing',
    objective: 'Give and take direct, specific feedback. Name whether a note is technical, creative or about communication.',
    deliverable: 'Run or attend 6 critique sessions. Each note must name which of the three it is.',
    criteria: ['Feedback is specific and actionable', 'No feedback about the person', 'The designer restates the note before fixing it']
  }
];

/* ---------- TEAM TRACKS ---------- */
const TRACK_MISSIONS = {
  kinetic: [
    {
      id: 'kin-01', code: 'KIN-01', hours: 6, origin: 'deck', type: 'course',
      title: 'Soni Courses',
      source: 'sonicourses.com', url: 'https://www.sonicourses.com/',
      duration: 'Self-paced',
      objective: 'Reference library for production quality the deck points the video team at.',
      deliverable: 'Pick one course, finish it, and rebuild one exercise with an Osolutions brief instead of the tutorial brief.',
      criteria: ['Finished, not sampled', 'Reworked with a real brief', 'Technique named and added to your notes']
    },
    {
      id: 'kin-02', code: 'KIN-02', hours: 6, origin: 'deck', type: 'course',
      title: 'Seif Hussam — 3D Courses',
      source: 'seifhussam3d.com', url: 'https://seifhussam3d.com/ar/',
      duration: 'Self-paced',
      objective: 'Add depth, camera and lighting logic to work that currently lives on a flat timeline.',
      deliverable: 'One shot with a real camera move and lighting that motivates the composition.',
      criteria: ['Camera move has a reason', 'Light direction is consistent', 'Renders integrated into an edit, not shown alone']
    },
    {
      id: 'kin-03', code: 'KIN-03', hours: 4, origin: 'added', type: 'practice',
      title: 'Storytelling vs Editing',
      source: 'Internal — named in the deck as the biggest gap',
      url: '',
      duration: '2 weeks',
      objective: 'Editing is already a strength across the team. Storytelling is the layer that sits on top of it, and this course builds it.',
      deliverable: 'Take one finished edit. Rebuild it from a written 5-beat story: hook, setup, turn, payoff, close. Same footage, different film.',
      criteria: ['The 5 beats written before touching the timeline', 'Every cut serves a beat', 'Someone who has not seen it can retell the story after one watch']
    },
    {
      id: 'kin-04', code: 'KIN-04', hours: 5, videos: [{ id: 'jC2srIYbA78', title: "Character Consistency: A Kling AI Canvas Workflow", by: "Sergio Valdez" }, { id: 'RK-989PgFk4', title: "How to Make Consistent Characters in Veo 3", by: "AI Video School" }], origin: 'added', type: 'practice',
      title: 'Character Sets & Environments',
      source: 'Internal — named in the deck as a required skill',
      url: '',
      duration: '2 weeks',
      objective: 'Build one character that survives across multiple environments without breaking. Consistency is the skill, not the render.',
      deliverable: 'One character, 6 shots, 3 different environments, recognisably the same character in all of them.',
      criteria: ['Same face, wardrobe and proportions across all 6', 'Environments lit differently on purpose', 'Reference sheet saved and reusable']
    },
    {
      id: 'kin-05', code: 'KIN-05', hours: 4, videos: [{ id: '53C4JPULu68', title: "All Camera Shot Sizes Explained", by: "Shawn Dolinski" }, { id: 'wiMUHOuwI5M', title: "What Are Camera Shot Sizes and Framing", by: "Postpace" }, { id: 'XEEgxwduYFA', title: "Mastering 27 Camera Shots, Moves, and Angles", by: "jimcostafilms" }], origin: 'added', type: 'practice',
      title: 'Space & Magnification',
      source: 'Internal — named in the deck for the execution phase',
      url: '',
      duration: '1 week',
      objective: 'Understand the power of space and magnification during execution: what to hold wide, what to push in on, and when the frame should breathe.',
      deliverable: 'One sequence cut twice — once with a static scale, once using scale as a storytelling tool. Show both.',
      criteria: ['Every push-in has a narrative trigger', 'Negative space used deliberately at least twice', 'The two versions feel different, not decorated']
    },
    {
      id: 'kin-06', code: 'KIN-06', hours: 3, origin: 'added', type: 'practice',
      title: 'Pacing & Rhythm',
      source: 'Internal', url: '',
      duration: '1 week',
      objective: 'Cut to a beat you chose, not to the beat the music happened to have.',
      deliverable: 'The same 30 seconds cut at three different rhythms. Defend which one ships.',
      criteria: ['Cut points marked before editing', 'Rhythm changes at the turn', 'You can explain the choice in one sentence']
    },
    {
      id: 'kin-07', code: 'KIN-07', hours: 4, origin: 'added', type: 'practice',
      title: 'Colour Grading',
      source: 'Internal', url: '',
      duration: '1 week',
      objective: 'Make the grade carry mood, and make it hold across shots from different sources.',
      deliverable: 'One mixed-source sequence graded to a single look. Before/after included.',
      criteria: ['Skin tones survive the grade', 'Shots match across sources', 'The look has a stated intention']
    },
    {
      id: 'kin-08', code: 'KIN-08', hours: 3, origin: 'added', type: 'practice',
      title: 'Sound Design & Mix',
      source: 'Internal', url: '',
      duration: '1 week',
      objective: 'Sound is half the edit. Stop treating it as the last 10 minutes before delivery.',
      deliverable: 'One piece with a real sound pass: ambience, effects, ducking, and a level-checked mix.',
      criteria: ['Dialogue or VO always intelligible', 'At least 3 designed effects', 'No clipping, levels checked against a standard']
    },
    {
      id: 'kin-09', code: 'KIN-09', hours: 6, videos: [{ id: '3PetDyf6Iwg', title: "5 FREE AI Video Generation Tools You Need to Try in 2026", by: "Digital Media Skills" }, { id: 'ziSfvzRFLac', title: "These 8 AI Video Tools Are Completely FREE", by: "Lassine AI" }], origin: 'added', type: 'practice',
      title: 'AI Video Production',
      source: 'Internal — extends the deck’s AI track into motion',
      url: '',
      duration: '2 weeks',
      objective: 'Motion deserves its own AI toolkit: generation, keyframing, upscaling, and the judgement for where AI footage belongs in a cut.',
      deliverable: 'One deliverable where AI-generated shots sit inside a real edit and nobody can point at the seam.',
      criteria: ['AI shots serve the story, not the demo', 'Consistent grade and grain with real footage', 'You can state where you refused to use it and why']
    },
    {
      id: 'kin-10', code: 'KIN-10', hours: 4, origin: 'added', type: 'practice',
      title: 'Motion Typography',
      source: 'Internal — bridges CORE-04 into motion',
      url: '',
      duration: '1 week',
      objective: 'Apply the hierarchy from CORE-04 to type that moves. Most kinetic type fails because the hierarchy was never there to begin with.',
      deliverable: 'One title sequence where hierarchy is readable at every frame, not just at rest.',
      criteria: ['Three levels of hierarchy hold during motion', 'Easing is deliberate', 'Legible at mobile size']
    }
  ],
  forge: [
    {
      id: 'frg-01', code: 'FRG-01', hours: 4, videos: [{ id: 'D6gSFNWP-eU', title: "Mood Boards Explained: A Simple Brand Design Tool", by: "Coursera" }, { id: 'pF1BDc0tZ6w', title: "What is Mood Board", by: "Canva" }, { id: '3r67_pPBeQY', title: "Best Brainstorming Trick for Artists: Mood Boards", by: "Art Prof" }, { id: 'rVHKbGWJVi8', title: "Art directing a project: how to make a moodboard", by: "GarageFarm Academy" }], origin: 'deck', type: 'practice',
      title: 'Mood Board Before Execution',
      source: 'Internal — the deck’s stated fix for repeated work',
      url: '',
      duration: 'Ongoing',
      objective: 'Build a mood board before starting and state the direction for the coming month or two. It is what gives every account a look that belongs only to it.',
      deliverable: 'A mood board and a one-paragraph direction, approved before any execution, for every new account cycle.',
      criteria: ['Board exists before the first artboard', 'Direction stated in writing', 'Two consecutive accounts do not look like each other']
    },
    {
      id: 'frg-02', code: 'FRG-02', hours: 4, origin: 'added', type: 'practice',
      title: 'Grid & Composition',
      source: 'Internal', url: '',
      duration: '1 week',
      objective: 'Stop centring everything. Build a grid, then break it on purpose.',
      deliverable: 'One campaign laid out on a documented grid across 4 formats.',
      criteria: ['Grid documented and reusable', 'Every break from it is intentional', 'Holds across all 4 formats']
    },
    {
      id: 'frg-03', code: 'FRG-03', hours: 5, videos: [{ id: 'KJhuHWeRr1k', title: "Easy Portrait Retouching Using Frequency Separation and Dodge and Burn", by: "Prince Meyson" }, { id: 'TGEtoMjLWvg', title: "Advanced Skin Retouching using Dodge & Burn and Frequency Separation", by: "The Tech Tourque" }, { id: 'PurAA6hWpuA', title: "Corrective Dodge and Burn and Frequency Separation", by: "iCapture Studios" }], origin: 'added', type: 'practice',
      title: 'Retouching & Compositing',
      source: 'Internal — extends CORE-05', url: '',
      duration: '1 week',
      objective: 'Clean, believable compositing: edges, shadows, colour integration. The part that separates a mockup from a finished piece.',
      deliverable: 'One composite where the subject genuinely belongs in the scene.',
      criteria: ['Edges hold at 100% zoom', 'Contact shadows present', 'Colour temperature matched']
    },
    {
      id: 'frg-04', code: 'FRG-04', hours: 6, origin: 'added', type: 'practice',
      title: 'Brand Systems',
      source: 'Internal', url: '',
      duration: '2 weeks',
      objective: 'Design the rules, not just the artwork. A system survives handover; a one-off does not.',
      deliverable: 'A mini brand system for one account: type scale, palette rules, layout patterns, do and don’t.',
      criteria: ['Another designer can use it without asking you', 'Covers at least 5 recurring formats', 'Written, not implied']
    },
    {
      id: 'frg-05', code: 'FRG-05', hours: 4, videos: [{ id: 'N8TQfE1qKeE', title: "Master Layout & Composition Design", by: "Satori Graphics" }, { id: 'v04_46cWiDY', title: "7 Advanced Tips For Layout & Composition", by: "Typefool" }], origin: 'added', type: 'practice',
      title: 'Layout For Social',
      source: 'Internal', url: '',
      duration: '1 week',
      objective: 'Design for the feed it actually lives in: thumb-stop, safe areas, and legibility at 30% size.',
      deliverable: 'One campaign adapted across story, square, portrait and cover — without a single stretched asset.',
      criteria: ['Readable at thumbnail size', 'Safe areas respected', 'Each format composed, not resized']
    },
    {
      id: 'frg-06', code: 'FRG-06', hours: 6, origin: 'added', type: 'practice',
      title: 'Art Direction',
      source: 'Internal', url: '',
      duration: '2 weeks',
      objective: 'Move from making the thing to deciding what the thing should be. Direction before execution.',
      deliverable: 'Two distinct directions for one brief, each with a stated rationale and a recommendation.',
      criteria: ['The two directions are genuinely different', 'Each has a written rationale', 'You recommend one and can defend it']
    },
    {
      id: 'frg-07', code: 'FRG-07', hours: 4, videos: [{ id: '7hdtmyIvg-E', title: "Dream Big. Pitch Bigger: Storytelling and Pitch Decks", by: "BizLitFest" }, { id: 'Ri0Pe1Y6lwM', title: "15 Slides you NEED on your Pitch Deck", by: "Slidebean" }, { id: 'EJ4XV9k8Gcc', title: "The Perfect Pitch Deck Structure (50+ Real Examples)", by: "Nik Zechner" }, { id: 'iHNwH4oiPIE', title: "Ultimate Pitch Deck Guide with Examples", by: "Raw Startup" }], origin: 'added', type: 'practice',
      title: 'Deck & Presentation Craft',
      source: 'Internal', url: '',
      duration: '1 week',
      objective: 'The work gets judged through the deck. A strong deck lets strong work land.',
      deliverable: 'One client-ready presentation of your own work: context, direction, execution, next step.',
      criteria: ['One idea per slide', 'Work shown in context, not floating', 'Ends with a decision the client can make']
    }
  ]
};

/* ---------- THE LADDER ----------
   Free material, ordered from mid-level to senior, taken by everyone. */
const LADDER_MISSIONS = [
  {
    id: 'lad-01', code: 'EDIT-1', origin: 'added', type: 'course', level: 'Foundation', hours: 6,
    title: "Editing Foundations in Premiere Pro",
    source: "Free YouTube courses (Premiere Pro is part of the Adobe licence)",
    url: 'https://www.youtube.com/watch?v=48Fn-PQILIY',
    duration: '6 hours',
    videos: [{ id: '48Fn-PQILIY', title: "Premiere Pro For Beginners — 2025 Edition", by: "Valentina Vee x Adobe Video" }, { id: 'u4vX5RgUX0E', title: "Premiere Pro Tutorial for Beginners — Full Course in 1 Hour", by: "" }, { id: 'oLMdXC_B1vQ', title: "Learn Adobe Premiere Pro Start to Finish — 2 Hour Workshop", by: "Adobe Video" }, { id: 'xDq3ij-oHJA', title: "Premiere Pro Tutorial for Beginners — Full Course", by: "" }, { id: 'aq-_Gd9EI_c', title: "Free Course: How to Use Adobe Premiere Pro for Beginners", by: "" }],
    objective: "Premiere Pro is the first editing tool everyone learns here, since it sits beside After Effects in the same Adobe workflow. Import, cut, trim, transitions, titles and export, end to end.",
    deliverable: "A 60 second edit built from raw footage, exported and shared with the team.",
    criteria: ["Clean cuts with no accidental gaps","Titles and audio levelled","Exported at the right size and format for its platform"]
  },
  {
    id: 'lad-12', code: 'STORY-1', origin: 'added', type: 'course', level: 'Foundation', hours: 3,
    title: "Storytelling Concepts: Structure, Beats and Emotion",
    source: "Free YouTube lessons",
    url: 'https://www.youtube.com/watch?v=gQ58-GPaj2k',
    duration: '3 hours',
    videos: [{ id: 'gQ58-GPaj2k', title: "The Three-Act Structure Explained in Less Than 2 Minutes", by: "" }, { id: 'dzi0p25nw2s', title: "Three Act Structure: The Ultimate Guide", by: "" }, { id: 'Kp7NR2cmSS4', title: "Intro to Story Beats (Save the Cat)", by: "" }, { id: 'DfLaFm-G3ag', title: "The 3-Act Structure — The Secret of Editing a Great Film Trailer", by: "" }, { id: 'HS0ZYtFLGmU', title: "7 Tips to Tell Better Stories Through Video Editing", by: "" }, { id: 'SIxQPIHtX64', title: "How to Tell a Story with Video Editing", by: "" }],
    objective: "Before any cutting technique, understand what a story is: setup, confrontation, resolution, and the beats between them. Everything later in this path uses this idea.",
    deliverable: "Take one finished video, mark its three acts and its main beats on the timeline, and write two sentences on what each act does.",
    criteria: ["You can name the setup, turning point and payoff of a piece","Beats are marked on a real timeline, not just described","You can explain why one cut earns its place in the story"]
  },
  {
    id: 'lad-02', code: 'EDIT-2', origin: 'added', type: 'course', level: 'Foundation', hours: 3,
    title: "Cuts and Pacing",
    source: "Free YouTube lessons",
    url: 'https://www.youtube.com/watch?v=J0ydlAqg6_8',
    duration: "4 hours",
    videos: [{ id: 'J0ydlAqg6_8', title: "The ONLY 7 Cuts You Need To Tell Any Story", by: "Tim Runia" }, { id: 'eraB3u3e7aM', title: "How to Control PACING in your Video Editing", by: "Abhay PS Rajawat" }, { id: 'WOVroZM6NCo', title: "Rhythm in Film Editing", by: "John Tindell" }, { id: 'a9reuDw4cnU', title: "How to Pace Your Film", by: "StudioBinder" }], 
    objective: "With the story structure from STORY-1 in place, learn the cut types and how pace shapes feeling, so each cut serves a beat.",
    deliverable: "Recut your edit from EDIT-1 twice with different pacing, marking the story beats first, then write one sentence on which one ships and why.",
    criteria: ["Each version has a stated idea behind its pacing","You can name the cut types you used","The two versions feel clearly different"]
  },
  {
    id: 'lad-03', code: 'MOTION-1', origin: 'added', type: 'course', level: 'Intermediate', hours: 8,
    title: "Motion Foundations in After Effects",
    source: "Free YouTube courses (After Effects is part of the Adobe licence)",
    url: 'https://www.youtube.com/watch?v=lHlyBUn9OAs',
    duration: "8 hours",
    videos: [{ id: 'lHlyBUn9OAs', title: "After Effects for Beginners — Free Course", by: "Motion by Nick" }, { id: 'ALmYrTm6EKQ', title: "Learn After Effects — Beginner Motion Design Workshop", by: "Adobe Video" }, { id: 'ROw_Xnmg2W4', title: "Complete Intro to Motion Design — Full After Effects Course", by: "TipTut" }, { id: '9dl2vd2vbk4', title: "After Effects Basics Tutorial Series for Beginners", by: "Motion Nations" }], 
    objective: "Animate shapes, text and layers with keyframes, masks and precomps, and know where everything lives in the timeline.",
    deliverable: "A 10 second looping motion piece built from your own layout.",
    criteria: ["Loops cleanly with no visible jump","Layers named and organised","Rendered and shared with the team"]
  },
  {
    id: 'lad-04', code: 'MOTION-2', origin: 'added', type: 'course', level: 'Intermediate', hours: 4,
    title: "Timing, Easing and Graph Editor",
    source: "Free YouTube lessons",
    url: 'https://www.youtube.com/watch?v=6zrEKEuJGKs',
    duration: "4 hours",
    videos: [{ id: '6zrEKEuJGKs', title: "Beautiful easing curves in After Effects", by: "Jake In Motion" }, { id: 'IzUxpC5xVi4', title: "After Effects Basics: 'Easing' and the Graph Editor", by: "Motion Teaching" }, { id: 'a1_b1uEOb8U', title: "Motion Graphics Masterclass (8 hours) — optional deep dive", by: "Ag Motion Designs" }], 
    objective: "What separates mid-level motion from senior motion is timing. Learn to shape the curve instead of accepting the default.",
    deliverable: "Take your MOTION-1 piece and rebuild every move with hand-shaped easing curves.",
    criteria: ["No keyframe left on default easing","Heavy and light objects move differently","Shown next to the original so the difference is visible"]
  },
  {
    id: 'lad-05', code: '3D-1', origin: 'added', type: 'course', level: 'Intermediate', hours: 10,
    title: "Blender Foundations",
    source: "Free — Blender is open source",
    url: 'https://www.youtube.com/watch?v=4haAdmHqGOw',
    duration: "10 hours",
    videos: [{ id: '4haAdmHqGOw', title: "Beginner Blender 4.0 Tutorial — the full donut course", by: "Blender Guru" }, { id: 'z-Xl9tGqH14', title: "Beginner Blender Tutorial (2026)", by: "Blender Guru" }], 
    objective: "Learn the interface, modelling, materials, lighting and rendering by building one complete scene. Everything later builds on this.",
    deliverable: "Your own finished render of the tutorial scene, with at least one change that makes it yours.",
    criteria: ["Modelled, shaded and lit by you","Rendered at final quality","One deliberate change from the tutorial"]
  },
  {
    id: 'lad-06', code: '3D-2', origin: 'added', type: 'course', level: 'Senior', hours: 6,
    title: "Blender Lighting and Materials",
    source: "Free YouTube lessons",
    url: 'https://www.youtube.com/watch?v=xACzjrh-pYo',
    duration: "6 hours",
    videos: [{ id: 'xACzjrh-pYo', title: "FREE Blender Course — Part 2: Lighting & Materials", by: "ukramedia" }, { id: 'vXe2Vsr0PEg', title: "Product Lighting in Blender (Free Course: Part 3)", by: "The Blenderender" }], 
    objective: "Light and material choices decide whether a 3D shot looks professional. Learn key, fill and rim lights and believable surfaces.",
    deliverable: "One object lit three different ways, with a note on what each setup communicates.",
    criteria: ["A reason behind every light","Materials look believable up close","Three clearly different moods"]
  },
  {
    id: 'lad-13', code: 'EDIT-3', origin: 'added', type: 'course', level: 'Senior', hours: 3,
    title: "DaVinci Resolve Essentials",
    source: "Free DaVinci Resolve — the full version costs nothing",
    url: 'https://www.youtube.com/watch?v=fDe7G8Tz6cA',
    duration: '3 hours',
    videos: [{ id: 'fDe7G8Tz6cA', title: "DaVinci Resolve 20 for Beginners: Crash Course", by: "Jason Yadlovski" }, { id: 'CC_-V5qjhaY', title: "DaVinci Resolve 20 — Complete Tutorial for Beginners", by: "Justin Brown" }],
    objective: "You already edit in Premiere. Resolve is the free tool that goes furthest in colour and sound, so learn just enough of it to grade and mix.",
    deliverable: "Open your EDIT-1 project in Resolve, rebuild the cut, and export it.",
    criteria: ["The cut matches your Premiere version","You can find the Edit, Color and Fairlight pages without help","Exported cleanly"]
  },
  {
    id: 'lad-07', code: 'GRADE-1', origin: 'added', type: 'course', level: 'Senior', hours: 5,
    title: "Colour Grading in DaVinci Resolve",
    source: "Free YouTube lessons",
    url: 'https://www.youtube.com/watch?v=jvQhY8F30uw',
    duration: "5 hours",
    videos: [{ id: 'jvQhY8F30uw', title: "DaVinci Resolve Color Grading for Beginners — Free Course", by: "Envato Tuts+" }, { id: 'QK6pAiaiXO4', title: "The Only Color Grading Guide You Need", by: "Graham Hunt" }, { id: 'LQiySO0eXGQ', title: "Easy Color Grading in DaVinci Resolve", by: "Elib Filmz" }], 
    objective: "Match shots from different sources, protect skin tones, and give a piece one intentional look.",
    deliverable: "One mixed-source sequence graded to a single look, with before and after.",
    criteria: ["Shots match across sources","Skin tones look natural","The look has a stated intention"]
  },
  {
    id: 'lad-08', code: 'SOUND-1', origin: 'added', type: 'course', level: 'Senior', hours: 3,
    title: "Sound for Editors",
    source: "Free YouTube lessons",
    url: 'https://www.youtube.com/watch?v=f5JWZpa_LmY',
    duration: "3 hours",
    videos: [{ id: 'f5JWZpa_LmY', title: "Complete DaVinci Resolve Audio Course — Free Fairlight Training", by: "DaVinci Dojo" }, { id: 'r00ZfXkUA2Y', title: "How I Get PERFECT AUDIO in DaVinci Resolve", by: "Joris Hermans" }, { id: 'tbH2MKPnc_0', title: "Fairlight Training: Introduction to Mixing", by: "Blackmagic Design" }], 
    objective: "Sound is half of the edit. Clean dialogue, level the mix and add a few designed effects.",
    deliverable: "Give one existing edit a proper sound pass: clean voice, ambience, a few effects, levelled mix.",
    criteria: ["Voice is always clear","No clipping","At least three designed sound effects"]
  },
  {
    id: 'lad-09', code: '3D-3', origin: 'added', type: 'course', level: 'Senior', hours: 7,
    title: "Blender Product Animation and Motion Graphics",
    source: "Free YouTube courses",
    url: 'https://www.youtube.com/watch?v=q3q3-iweRZ8',
    duration: "7 hours",
    videos: [{ id: 'q3q3-iweRZ8', title: "FREE COURSE: Blender Product Animation (do Chapter 1, serum bottle)", by: "JB 3D Studio" }, { id: 'tWvgHbZXCtA', title: "Geometry Nodes for Complete Beginners — Part 1", by: "Ryan King Art" }, { id: '-M-Y3WYPvnE', title: "Create Easy Motion Graphics With Geometry Nodes", by: "Terry Blend" }], 
    objective: "Animate a lit product shot and learn the basics of procedural motion with Geometry Nodes.",
    deliverable: "One animated product shot of 8 to 10 seconds, rendered and ready to drop into an edit.",
    criteria: ["Camera move has a purpose","Lighting carried over from 3D-2","Renders cleanly with no flicker"]
  },
  {
    id: 'lad-10', code: 'AI-1', origin: 'added', type: 'course', level: 'Senior', hours: 4,
    title: "Free AI Video Workflow",
    source: "Free and open source tools",
    url: 'https://www.youtube.com/watch?v=0z8Pp4TaAl8',
    duration: "4 hours",
    videos: [{ id: '31GR1pXlB1g', title: "My AI Filmmaking Workflow: Kling, Veo & Nano Banana", by: "AI Video School" }, { id: 'htpz-FgzJdM', title: "Kling 3.0 AI Video Generator: Free AI Video Tool", by: "BrainyBytes" }, { id: '17YPqat8aDE', title: "Kling AI Image to Video Tutorial", by: "Cem Eygi Media" }, { id: '3PetDyf6Iwg', title: "5 FREE AI Video Generation Tools You Need to Try in 2026", by: "Digital Media Skills" }], 
    objective: "Build a repeatable image to video workflow with free tools, so AI footage becomes something you can plan, not something you hope for. Free tools give limited credits, so test on short clips first.",
    deliverable: "One 5 second AI shot made with a documented, repeatable workflow, cut into a real edit.",
    criteria: ["The workflow is written down so someone else can repeat it","Matches the grade of surrounding footage","Used where it helps the story"]
  },
  {
    id: 'lad-11', code: 'CAPSTONE', origin: 'added', type: 'course', level: 'Senior', hours: 8, videos: [{ id: 'vlRmtD1FGlA', title: "The Story to Motion Design Workflow: From Brief to Animation", by: "Styleframe Saturdays" }, { id: 'UMTyVhq7k-E', title: "How to edit a TV Commercial", by: "Michael Odelberth" }, { id: 'Zs9DPR9AsS8', title: "How To Edit A Product Commercial", by: "The Blenderender" }],
    title: "Senior Capstone — one piece, every skill",
    source: "Internal — the proof of senior level",
    url: '',
    duration: "8 hours",
    
    objective: "Bring editing, motion, 3D and AI together in one piece, the way a senior would on a real brief.",
    deliverable: "A 30 second piece that uses a real edit, a motion graphics layer, one Blender shot and one AI shot, graded and mixed.",
    criteria: ["Starts from a written brief and a storyboard","Every technique serves the story","Graded, mixed and exported ready to publish","Presented in three minutes, with the reasoning"]
  }
];

/* ---------- DESIGN LADDER ----------
   Free material for the Design Team: craft, branding, art direction, AI. */
const DESIGN_MISSIONS = [
  {
    id: 'des-01', code: 'CRAFT-1', origin: 'added', type: 'course', level: 'Intermediate', hours: 6,
    title: "Photoshop Craft",
    source: "Free YouTube lessons (Photoshop is part of the Adobe licence)",
    url: 'https://www.youtube.com/watch?v=RzBHzo-IWQU',
    duration: '6 hours',
    videos: [{ id: 'RzBHzo-IWQU', title: "Adobe Photoshop Free Course for Beginners (Full)", by: "Pixel & Bracket" }, { id: 'L70dxMOSecU', title: "Advanced Photoshop for Everyone", by: "Envato Tuts+" }, { id: 'y501KkJGsOY', title: "Free Graphic Design Course: Beginner to Advanced Photoshop", by: "Azad Chaiwala" }],
    objective: "Strong layout is only as good as the craft under it: layers, masks, selections, smart objects and non-destructive workflow done properly.",
    deliverable: "Rebuild one of your own older pieces with a fully non-destructive file: named layers, masks, smart objects, nothing flattened.",
    criteria: ["Every edit can be changed later","Layers named and grouped so a colleague can open the file","Edges and masks hold up at 100% zoom"]
  },
  {
    id: 'des-02', code: 'CRAFT-2', origin: 'added', type: 'course', level: 'Intermediate', hours: 6,
    title: "Illustrator and Logo Construction",
    source: "Free YouTube lessons (Illustrator is part of the Adobe licence)",
    url: 'https://www.youtube.com/watch?v=0_4-hbHM0Ck',
    duration: '6 hours',
    videos: [{ id: '0_4-hbHM0Ck', title: "Adobe Illustrator Course: 100% FREE", by: "Jeremy Mura" }, { id: 'mXYPZ7YGwcM', title: "Create a Vector Logo Design from Sketch", by: "Dom Designs" }, { id: 'xE8-LyEJQd8', title: "Learn How To Draw a Vector Logo in Adobe Illustrator", by: "Dansky" }],
    objective: "Vector craft is the base of every identity. Learn clean paths, shape building and the sketch to vector process.",
    deliverable: "Take three pencil sketches of a mark and build them as clean vectors, then pick one.",
    criteria: ["Paths use the fewest points that work","Curves are smooth at 400% zoom","The mark works in one colour"]
  },
  {
    id: 'des-03', code: 'LAYOUT-1', origin: 'added', type: 'course', level: 'Intermediate', hours: 5,
    title: "Layout Systems: Grids and Composition",
    source: "Free YouTube lessons",
    url: 'https://www.youtube.com/watch?v=kWbp1vEEuB0',
    duration: '5 hours',
    videos: [{ id: 'kWbp1vEEuB0', title: "Learn Grids and Layouts in Graphic Design", by: "Paola Kassa" }, { id: 'oPrDgIuxdYQ', title: "Better Layouts in Minutes: Using 6 Professional Grids", by: "GraphiqVibe" }, { id: 'DDDFYt7N4Xg', title: "Grid Systems in Graphic Design", by: "4 The Creatives" }, { id: 'N8TQfE1qKeE', title: "Master Layout & Composition Design", by: "Satori Graphics" }],
    objective: "Stop centring everything. Build a grid, use it, then break it on purpose. Pairs with CORE-04 so type and layout are learned together.",
    deliverable: "One campaign laid out on a documented grid in three formats.",
    criteria: ["The grid is drawn and written down","Every break from the grid is deliberate","Holds across all three formats"]
  },
  {
    id: 'des-04', code: 'BRAND-1', origin: 'added', type: 'course', level: 'Intermediate', hours: 5,
    title: "Brand Strategy and Positioning",
    source: "Free YouTube lessons",
    url: 'https://www.youtube.com/watch?v=y1YiAKzivsg',
    duration: '5 hours',
    videos: [{ id: 'y1YiAKzivsg', title: "Brand Strategy for Beginners: Audience, Positioning, Values & Personality", by: "4 The Creatives" }, { id: 'swPSJGXExgo', title: "How To Create A Brand Positioning Strategy", by: "Brand Master Academy" }, { id: 'CivS0WAZzlc', title: "Brand Positioning: A 4-Step Framework", by: "Elements Brand Management" }, { id: 'Rcv-J6534oE', title: "What Is Brand Positioning? With Examples", by: "Brand Master Academy" }],
    objective: "A strong identity starts with a decision about who the brand is for and why it matters. Learn audience, positioning, values and personality before drawing anything.",
    deliverable: "A one page brand strategy for a real or fictional brand: audience, positioning line, three values, personality in five words.",
    criteria: ["The positioning fits in one sentence","It names what the brand is not","Written before any visual work starts"]
  },
  {
    id: 'des-05', code: 'BRAND-2', origin: 'added', type: 'course', level: 'Senior', hours: 7,
    title: "Logo and Identity Design",
    source: "Free YouTube lessons",
    url: 'https://www.youtube.com/watch?v=mhUMNu7XeTE',
    duration: '7 hours',
    videos: [{ id: 'mhUMNu7XeTE', title: "Complete Brand Identity Design from Zero to Mockups", by: "GraphiqVibe" }, { id: 'FBTvh_OOcNY', title: "How to Design a Brand Identity (Full Guide 2026)", by: "Yanis Xavier" }, { id: 'yB2j6JJmnJk', title: "How To Design a Brand Identity: Real Client Process", by: "Anik Jain" }],
    objective: "Turn the strategy into a mark, a type and colour system and a set of applications, following the process working studios use.",
    deliverable: "A full identity built on your BRAND-1 strategy: logo, colour, type and three mockups.",
    criteria: ["Every visual choice traces back to the positioning","The mark works large and at favicon size","Presented as a story, not a sheet of assets"]
  },
  {
    id: 'des-06', code: 'BRAND-3', origin: 'added', type: 'course', level: 'Senior', hours: 5,
    title: "Brand Guidelines and Applications",
    source: "Free YouTube lessons",
    url: 'https://www.youtube.com/watch?v=bj5UMd1IQUs',
    duration: '5 hours',
    videos: [{ id: 'bj5UMd1IQUs', title: "How to Create Brand Guidelines", by: "Edward White" }, { id: 'STWzeKO2CGE', title: "How to design a brand style guide", by: "Kayla" }, { id: 'qFEROyN9kWc', title: "How to create a brandbook", by: "Simplified HQ" }, { id: 'isl5vIjqKDA', title: "Let's InDesign: A Brand Guide", by: "Adobe Live" }],
    objective: "An identity only survives handover if it is documented. Build the guidelines another designer could use without asking you.",
    deliverable: "A guidelines document for your BRAND-2 identity: logo rules, colour, type, layout, do and do not.",
    criteria: ["Another designer could use it unaided","Covers at least five recurring formats","Exported as a clean PDF"]
  },
  {
    id: 'des-07', code: 'ART-1', origin: 'added', type: 'course', level: 'Senior', hours: 6,
    title: "Art Direction: Visual Language and Moodboards",
    source: "Free YouTube lessons",
    url: 'https://www.youtube.com/watch?v=-oMqEVHcukg',
    duration: '6 hours',
    videos: [{ id: '-oMqEVHcukg', title: "How a Brand Designer Actually Moodboards", by: "Will Paterson" }, { id: 'FzNpsv6l-mY', title: "Brand Identity Design Process: Mood Board & Visual Direction", by: "Megan Weeks" }, { id: 'GSBjVedREWE', title: "Mastering Moodboards: Great Creative Work", by: "orenmeetsworld" }, { id: 'gK0ynvv9Yas', title: "How I Create Mood Boards For My Design Projects", by: "Paola Kassa" }, { id: 'uOvNil7caN4', title: "How to Art Direct your Mood Board in Photoshop", by: "Jason Murray" }],
    objective: "Art direction is deciding what the work should look like and why, before anyone opens a file. Learn to build a visual language, not a collage.",
    deliverable: "Two genuinely different visual directions for one brief, each with a moodboard, a written rationale and a recommendation.",
    criteria: ["The two directions are clearly different","Each moodboard is annotated, not just pretty","You recommend one and can defend it"]
  },
  {
    id: 'des-08', code: 'ART-2', origin: 'added', type: 'course', level: 'Senior', hours: 6,
    title: "Campaign Concepting",
    source: "Free YouTube lessons",
    url: 'https://www.youtube.com/watch?v=9pCUKOSXrjM',
    duration: '6 hours',
    videos: [{ id: '9pCUKOSXrjM', title: "Intro to Concepting: How Ad Creatives Actually Start Ideas", by: "Stuff About Advertising" }, { id: 'fXtb_BH0QQ4', title: "How Great Campaign Ideas Are Actually Created", by: "MySkill" }, { id: '2q4ri4pvVIQ', title: "How to Brainstorm: Pro Advertising Methods", by: "Stuff About Advertising" }, { id: 'Qo7RZSO2YFg', title: "Creative Block? 3 Ways to Get Unstuck", by: "Stuff About Advertising" }, { id: '_VtCIjVVU2s', title: "Creative Strategy for Beginners", by: "Julian Cole" }],
    objective: "A campaign is one idea that works in many places. Learn to find that idea, test it and carry it across formats.",
    deliverable: "A campaign concept from brief to three executions, with the one line idea written first.",
    criteria: ["The idea fits in one sentence","The three executions clearly belong together","You rejected at least ten other ideas on paper"]
  },
  {
    id: 'des-09', code: 'AI-2', origin: 'added', type: 'course', level: 'Intermediate', hours: 5,
    title: "AI for Designers: Free Image Workflow",
    source: "Free and open source tools",
    url: 'https://www.youtube.com/watch?v=w8EcDV3tOCI',
    duration: '5 hours',
    videos: [{ id: 'w8EcDV3tOCI', title: "Beginner's Guide to Writing Your First Prompt", by: "OpenArt" }, { id: '2mZgRdcyN8w', title: "Full AI Art Workflow: ControlNet & Stable Diffusion", by: "Sebastian Kamph" }, { id: 'g-9wo9v4mCs', title: "120 FREE Art Styles to Unlock Flux", by: "Promptvara" }, { id: 'Hd1Li22jjBU', title: "How to Install Stable Diffusion (Forge)", by: "Endangered AI" }],
    objective: "Use free generative tools as part of a design workflow rather than a one off trick: prompting, references, and finishing in Photoshop. If the workstation cannot run models locally, use the free cloud options shown in the videos.",
    deliverable: "Three finished assets for a real brief where AI made the raw image and you did the finishing, with the workflow written down.",
    criteria: ["The workflow is documented so someone can repeat it","Finished in Photoshop, not used raw","Style matches the brand, not the tool default"]
  },
  {
    id: 'des-10', code: 'AI-3', origin: 'added', type: 'course', level: 'Senior', hours: 5,
    title: "AI Art Direction: Consistent Style and Characters",
    source: "Free and open source tools",
    url: 'https://www.youtube.com/watch?v=Uls_jXy9RuU',
    duration: '5 hours',
    videos: [{ id: 'phtGr4mZ-vU', title: "Improve your Flux image generation with prompts", by: "Code Crafters Corner" }, { id: 'A269uxDhc5s', title: "How to Use and Install Controlnet in ForgeUI", by: "Ai Foundry" }, { id: 'DWvcLggvWcQ', title: "Controlnet Stable Diffusion Tutorial In 8 Minutes", by: "Bitesized Genius" }, { id: 'mmZSOBSg2E4', title: "ControlNet Stable Diffusion Updated Full Tutorial", by: "Aigen" }],
    objective: "The senior skill is control: one visual language held across a whole set, not a lucky single image. Use pose and style controls to keep a set consistent.",
    deliverable: "A set of six images in one consistent style or with one consistent character, with the setup that produced them.",
    criteria: ["All six clearly belong to one world","The reference and prompt set is saved and reusable","Directed by the brand moodboard from ART-1"]
  },
  {
    id: 'des-11', code: 'ART-3', origin: 'added', type: 'course', level: 'Senior', hours: 4,
    title: "Presenting Ideas and Leading Reviews",
    source: "Free YouTube lessons",
    url: 'https://www.youtube.com/watch?v=mU6vF385Z1k',
    duration: '4 hours',
    videos: [{ id: 'mU6vF385Z1k', title: "How to Present Ideas to Creative Director With Confidence", by: "Stuff About Advertising" }, { id: '_WyYr1p1XVk', title: "How to Present Design So Clients Say YES", by: "Flux Academy" }, { id: 'RJEINa1G1cQ', title: "How to Present Logo Concepts to Clients", by: "Megan Weeks" }],
    objective: "A creative lead runs the review: frames the problem, presents the direction and gives notes that move the work forward.",
    deliverable: "Run one internal review for another designer: frame the brief, give notes, and agree the next step.",
    criteria: ["Notes are specific and about the work","The designer leaves knowing what to change","The review ends with a decision"]
  },
  {
    id: 'des-12', code: 'CAPSTONE-D', origin: 'added', type: 'course', level: 'Senior', hours: 8, videos: [{ id: 'C65_Po3pt_8', title: "The ONLY Graphic Design Tutorial You Will Ever Need: Full Process", by: "Satori Graphics" }, { id: 'wALKWj7rQq4', title: "My Logo & Brand Identity Design Process", by: "Typefool" }, { id: 'MFCMSRnxE28', title: "Brand Identity Design Process: Custom Logo Design", by: "Megan Weeks" }],
    title: "Design Capstone: one brand, one campaign",
    source: "Internal — the proof of level",
    url: 'https://www.youtube.com/watch?v=mhUMNu7XeTE',
    duration: '8 hours',
    
    objective: "Bring strategy, identity, art direction and AI into one piece of work, the way it happens on a real account.",
    deliverable: "A mini brand with strategy, identity, guidelines and a three execution campaign, presented in five minutes.",
    criteria: ["Starts from a written strategy","Identity and campaign clearly belong together","At least one AI assisted asset, finished by hand","Presented with the reasoning for every major decision"]
  }
];

/* ---------- STAGE 2 (month 4) ----------
   Extra depth, found by search, still free. */
const STAGE2_MISSIONS = [
  {
    id: 's2-01', code: 'S2-PORT', origin: 'added', type: 'course', level: 'Stage 2', hours: 4,
    title: "Portfolio and Case Studies",
    source: "Free YouTube lessons",
    url: 'https://www.youtube.com/watch?v=qelg3fYlxAE',
    duration: '4 hours',
    videos: [{ id: 'qelg3fYlxAE', title: "Presenting Your Graphic Design Portfolio: A Creative Director's Tips", by: "Tirso Gamboa" }, { id: 'jo6t-TxbUL0', title: "What to include in a design case study", by: "Monica's Design Process" }, { id: 'zCgM6JQYyTg', title: "7 Tips For Design Portfolio Presentation", by: "Zimri Mayfield" }, { id: 'w-PoV_sIWos', title: "Presenting portfolio projects in a design interview", by: "femke.design" }, { id: 'VFAkgNpAVSo', title: "Portfolio Tips: Reviewing Your Design Work", by: "The Futur Academy" }],
    objective: "Work that is not documented is invisible. Turn four months of work into case studies that show the problem, the thinking and the result.",
    deliverable: "Two case studies from work done on this plan, each with the brief, your role, the process and the outcome.",
    criteria: ["Each case study starts from the problem, not the software","Process shown with real sketches or drafts","You can present either one in three minutes"]
  },
  {
    id: 's2-02', code: 'S2-AE', origin: 'added', type: 'course', level: 'Stage 2', hours: 5,
    title: "After Effects Expressions",
    source: "Free YouTube lessons",
    url: 'https://www.youtube.com/watch?v=3_m_vwRF4_U',
    duration: '5 hours',
    videos: [{ id: '3_m_vwRF4_U', title: "How to Use Wiggle Expression in After Effects", by: "Quick Fix Up" }, { id: 'UvZqWnVkBto', title: "After Effects Tutorial: loopOut() Expression", by: "Andy Ford Video" }, { id: 'RpAdFa7IzLU', title: "How to Use LoopOut + Wiggle Expression", by: "Mike Murphy" }, { id: 'vyu7s4-3Vio', title: "After Effects Expression Basics", by: "WOO Visual Art" }],
    objective: "Expressions let you build motion once and reuse it: loops, wiggles and links that replace hundreds of keyframes.",
    deliverable: "Rebuild one earlier motion piece so its repeating moves run on expressions, with the keyframe count cut by at least half.",
    criteria: ["At least three different expressions used","Nothing is hard coded that should be controllable","The piece looks identical to the original"]
  },
  {
    id: 's2-03', code: 'S2-VFX', origin: 'added', type: 'course', level: 'Stage 2', hours: 7,
    title: "Blender Camera Tracking and VFX Integration",
    source: "Free YouTube lessons",
    url: 'https://www.youtube.com/watch?v=ui0JUHE12k8',
    duration: '7 hours',
    videos: [{ id: 'ui0JUHE12k8', title: "A Beginner's Guide to Camera Tracking in Blender 4.0", by: "Jacob Zirkle" }, { id: 'EAjbcod1HRQ', title: "Complete Blender Camera Tracking Tutorial: From Footage to Finished VFX", by: "Axel Olsson" }, { id: '-aWApR4tUFo', title: "Blender Motion Tracking Part 3: Lighting, Compositing & Final", by: "UDOCGI" }],
    objective: "Put a 3D object into real footage so it sits there convincingly: tracking, matching light and shadow, and compositing.",
    deliverable: "A 5 second shot of a 3D object tracked into your own footage, with matching light and shadow.",
    criteria: ["The track does not slide","Shadows and reflections match the scene","Exported and cut into an edit"]
  },
  {
    id: 's2-04', code: 'S2-ED', origin: 'added', type: 'course', level: 'Stage 2', hours: 6,
    title: "Editing Commercials and Brand Films",
    source: "Free YouTube lessons",
    url: 'https://www.youtube.com/watch?v=UMTyVhq7k-E',
    duration: '6 hours',
    videos: [{ id: 'UMTyVhq7k-E', title: "How to edit a TV Commercial", by: "Michael Odelberth" }, { id: 'dsRkaKAuORQ', title: "How to Edit a Commercial in DaVinci Resolve", by: "Images By Zel" }, { id: 'pUlH1UQgK0o', title: "How to Edit a Motion Graphics Commercial (Premiere Pro)", by: "Premiere Basics" }, { id: 'cwCCUAOV0I4', title: "Editing Tricks to Level Up Your Video Ads", by: "Linx Digital" }],
    objective: "Commercials are edited to a clock and a message. Learn how a 30 second ad is structured and cut.",
    deliverable: "A 30 second commercial cut from supplied footage, with a hook in the first three seconds and a clear call to action.",
    criteria: ["The hook works with the sound off","Exactly the right length for its platform","One message, stated clearly"]
  },
  {
    id: 's2-05', code: 'S2-PACK', origin: 'added', type: 'course', level: 'Stage 2', hours: 6,
    title: "Packaging Design",
    source: "Free YouTube lessons",
    url: 'https://www.youtube.com/watch?v=vVmJXUakZUk',
    duration: '6 hours',
    videos: [{ id: 'vVmJXUakZUk', title: "Product Packaging Design From Scratch: Full Process", by: "itsbossin" }, { id: 'hbABAW2csEE', title: "Modern Product Packaging Design Tutorial (3D Mockup)", by: "Megan Weeks" }, { id: 'WeDJv63Wgjk', title: "Learn Packaging Design Part 3: Dielines into 3D Mockups", by: "GraphiqVibe" }, { id: 'YxjpEiO-fMQ', title: "How To Create a Product Packaging Mockup Template in Photoshop", by: "VerticDesigns" }],
    objective: "Packaging is identity you can hold. Learn dielines, structure and how a design wraps across a physical object.",
    deliverable: "Packaging for one product built on a real dieline, with a mockup, applying your brand identity work.",
    criteria: ["Built on a correct dieline","Legible on every face","Shown in a believable mockup"]
  },
  {
    id: 's2-06', code: 'S2-EDIT', origin: 'added', type: 'course', level: 'Stage 2', hours: 6,
    title: "Editorial Layout in InDesign",
    source: "Free YouTube lessons",
    url: 'https://www.youtube.com/watch?v=yvDvSG2HxVA',
    duration: '6 hours',
    videos: [{ id: 'yvDvSG2HxVA', title: "Create a Stunning Magazine Layout from Scratch", by: "The Online Learning Space" }, { id: 'kb7VvaiS_70', title: "Design a Stunning Magazine Layout in InDesign & Illustrator", by: "The Online Learning Space" }, { id: 'LbnXpxehVsY', title: "Design a Magazine Spread in Adobe InDesign", by: "Matt Dombrowski" }],
    objective: "Long form layout is where grids, type and hierarchy are tested together. Learn styles, master pages and flow.",
    deliverable: "A four page editorial spread built with paragraph styles, a grid and master pages.",
    criteria: ["All text uses styles, none set by hand","A visible grid holds every page","Reads clearly at a glance"]
  },
  {
    id: 's2-07', code: 'S2-SOC', origin: 'added', type: 'course', level: 'Stage 2', hours: 5,
    title: "Social Design Systems and Templates",
    source: "Free YouTube lessons",
    url: 'https://www.youtube.com/watch?v=LEEiSUlfgIo',
    duration: '5 hours',
    videos: [{ id: 'LEEiSUlfgIo', title: "Design Better Social Media Posts (Full Process)", by: "GraphiqVibe" }, { id: 'Ac3b4vmYJks', title: "How to build unbreakable Brand Templates", by: "Canva" }, { id: 'Ds7hQKDxdrQ', title: "How to Keep Your Brand Consistent", by: "DIY Design Club" }, { id: 'G9dYsmyvNos', title: "Building Designs for Your Brand's Social Media", by: "Adobe Live" }],
    objective: "Turn one-off posts into a system others can use without breaking the brand.",
    deliverable: "A template set for one account: five post types, locked structure, editable content, written rules.",
    criteria: ["A teammate can use it without asking you","The brand holds across all five types","Works in all required formats"]
  },
  {
    id: 's2-08', code: 'S2-LEAD', origin: 'added', type: 'course', level: 'Stage 2', hours: 6,
    title: "Giving Direction and Critique",
    source: "Free YouTube lessons",
    url: 'https://www.youtube.com/watch?v=fcoMDIn52pE',
    duration: '6 hours',
    videos: [{ id: 'fcoMDIn52pE', title: "How to Give Better Design Feedback", by: "Superside" }, { id: 'JcqG3dILKZY', title: "How to Give a Professional Design Critique", by: "Lindsay Marsh" }, { id: 'wySDdnwxtRY', title: "How to give great creative direction to other creatives and designers", by: "Creative Director Studio" }, { id: 'jrm5rVNhZ2I', title: "Design Leadership: One on One Meetings to Build Trust", by: "Headway" }, { id: 'dRjW-bscMVA', title: "Advice for New Creative Directors", by: "Philip VanDusen" }],
    objective: "Leading creative work means giving notes that move it forward and building trust with the people doing it.",
    deliverable: "Run three real critiques and write down, for each, the note you gave and what changed because of it.",
    criteria: ["Notes are about the work, never the person","The designer knows exactly what to do next","You asked at least one question per critique"]
  },
  {
    id: 's2-09', code: 'S2-PROJ-M', origin: 'added', type: 'course', level: 'Stage 2', hours: 10, videos: [{ id: 'sB9cbAvC1L0', title: "Storyboards for Motion Design", by: "ECAbrams" }, { id: '84rA66PobII', title: "From Storyboard to Motion", by: "ECAbrams" }, { id: 'HtFOnuH6c-Q', title: "How to Create Amazing Style Frames for Motion Design", by: "Ben Marriott" }, { id: 'NvifSxoYmEg', title: "Style Frames for Motion Design", by: "ECAbrams" }],
    title: "Stage 2 Project: a real motion piece",
    source: "Internal — the proof of Stage 2",
    url: '',
    duration: '10 hours',
    
    objective: "Deliver one real piece for a real brief, using what Stage 2 added.",
    deliverable: "A 45 second piece for a real account that uses expressions, a tracked or 3D element and a commercial structure, delivered on time.",
    criteria: ["Starts from a written brief","At least two Stage 2 techniques used","Delivered and accepted by the account owner"]
  },
  {
    id: 's2-11', code: 'S2-PROJ-D', origin: 'added', type: 'course', level: 'Stage 2', hours: 10, videos: [{ id: 'sYQIMii1FII', title: "Logo guidelines: a walk through a guidelines document", by: "Rock Your Brand" }, { id: 'nPS-TOeiRCg', title: "Layout & Typography for Beginners", by: "dedicated designer" }, { id: 'qJ946Xf6rjw', title: "How to Effectively Brief a Graphic Design Project", by: "magier" }],
    title: "Stage 2 Project: a real design system",
    source: "Internal — the proof of Stage 2",
    url: '',
    duration: '10 hours',
    
    objective: "Deliver one real piece of work that proves the extra depth: not a single asset but a system.",
    deliverable: "A real project delivered end to end: strategy, identity or packaging or editorial, and the templates to run it.",
    criteria: ["Starts from a written brief","More than one format delivered","Delivered and accepted by the account owner"]
  }
];

/* ---------- STAGE 2, months 5 and 6 ---------- */
const STAGE3_MISSIONS = [
  {
    id: 'm-01', code: 'S2-ANIM', origin: 'added', type: 'course', level: 'Stage 2', hours: 5,
    title: "Animation Principles in After Effects",
    source: 'Free YouTube lessons',
    url: 'https://www.youtube.com/watch?v=Cxuk8wJQNsY',
    duration: '5 hours',
    videos: [{ id: 'Cxuk8wJQNsY', title: "Anticipation: The 12 Principles of Animation", by: "Purple Pie Studios" }, { id: 'feCnLnqqFsI', title: "Animation 201: Secondary Action in After Effects", by: "Adobe Live" }, { id: 'PlLO2WFET6s', title: "Animation Principles in After Effects", by: "Gareth David Studio" }, { id: 'dd1goyY3eXg', title: "12 Principles of Animation: The Complete Series", by: "TipTut" }, { id: 'zfaZtLyyxAI', title: "Making the most of the 12 basic principles for Motion Graphics", by: "Escape Studios" }],
    objective: "Follow the videos, then apply anticipation, overshoot and follow through to your own work.",
    deliverable: "Redo one earlier animation so it uses at least four principles, and show before and after.",
    criteria: ["Four principles clearly visible","Motion feels weighted, not floaty","Before and after shown side by side"]
  },
  {
    id: 'm-02', code: 'S2-TYPE', origin: 'added', type: 'course', level: 'Stage 2', hours: 5,
    title: "Kinetic Typography",
    source: 'Free YouTube lessons',
    url: 'https://www.youtube.com/watch?v=-UiaPUbTaME',
    duration: '5 hours',
    videos: [{ id: '-UiaPUbTaME', title: "After Effects Tutorial: Kinetic Typography #018", by: "Masd*Lab" }, { id: '4vLwhXY0ZRw', title: "Typography Motion Graphics Animation in After Effects", by: "Motion Nations" }, { id: 'kD73GVXwLXg', title: "Kinetic Typography in After Effects: No Plugins", by: "Avnish Parker" }, { id: 'ICQL3SnPOcU', title: "Text Motion Graphics Tutorial", by: "Ag Motion Designs" }],
    objective: "Make text move with rhythm and hierarchy, following four full builds.",
    deliverable: "A 15 second kinetic type piece from a short script, timed to a voice or music track.",
    criteria: ["Hierarchy stays readable while moving","Timing follows the audio","No default easing"]
  },
  {
    id: 'm-03', code: 'S2-DOC', origin: 'added', type: 'course', level: 'Stage 2', hours: 6,
    title: "Interview and Documentary Editing",
    source: 'Free YouTube lessons',
    url: 'https://www.youtube.com/watch?v=q4ZxiJbPD9A',
    duration: '6 hours',
    videos: [{ id: 'q4ZxiJbPD9A', title: "Documentary editing: Cut interviews short for story", by: "Moundain" }, { id: 'S9iZ2ZvHVHo', title: "Documentary Scene Editing: B-Roll, A-Roll, Music and Sound", by: "Joshua Kirk" }, { id: '6k7ahnIWvcY', title: "How to Edit a Documentary Like a Pro (4 Lessons)", by: "Austen Menges" }, { id: 'R89niSkCdkg', title: "How to Edit Interviews with B-Roll in Premiere Pro", by: "ParEdits" }, { id: 'LWa-35PXDDg', title: "How to Edit B-Roll: Beginners Guide", by: "Jeven Dovey" }],
    objective: "Cut long interviews into a clear story and cover them with B-roll.",
    deliverable: "A 90 second interview piece with at least five B-roll cutaways.",
    criteria: ["The story makes sense without the questions","B-roll supports the words, not decorates them","Audio levelled"]
  },
  {
    id: 'm-04', code: 'S2-3DANIM', origin: 'added', type: 'course', level: 'Stage 2', hours: 6,
    title: "Blender Animation Basics",
    source: 'Free YouTube lessons',
    url: 'https://www.youtube.com/watch?v=5WOrfMz2Sqs',
    duration: '6 hours',
    videos: [{ id: '5WOrfMz2Sqs', title: "Beginners Guide to Animation in Blender 4: Keyframes", by: "Grant Abbitt" }, { id: 'geE8Sy97CQE', title: "Beginners Guide to Animation in Blender 4: Graph Editor", by: "Grant Abbitt" }, { id: 'xACMr9nFELU', title: "The Basics of Animation & Keyframes in Blender", by: "Ryan King Art" }, { id: 'sc64wS-gukU', title: "How to Use the Graph Editor for Beginners", by: "Ryan King Art" }, { id: '1_WbNMZplIQ', title: "Animation Quick Start Guide for Absolute Beginners", by: "Ryan King Art" }],
    objective: "Move objects with intent in 3D: keyframes, interpolation and the graph editor.",
    deliverable: "A 6 second bouncing and sliding object animation with hand-shaped curves.",
    criteria: ["Curves edited, not left on default","Clear weight and timing","Rendered and shared"]
  },
  {
    id: 'm-05', code: 'S2-CAM', origin: 'added', type: 'course', level: 'Stage 2', hours: 4,
    title: "Shots, Angles and Camera Movement",
    source: 'Free YouTube lessons',
    url: 'https://www.youtube.com/watch?v=53C4JPULu68',
    duration: '4 hours',
    videos: [{ id: '53C4JPULu68', title: "All Camera Shot Sizes Explained", by: "Shawn Dolinski" }, { id: 'SlNviMsi0K0', title: "12 Camera Angles to Enhance Your Films", by: "Full Time Filmmaker" }, { id: 'Ce923BeqsXU', title: "Camera Movements Explained 101", by: "Rebel Filmmakers" }, { id: 'XEEgxwduYFA', title: "Mastering 27 Camera Shots, Moves, and Angles", by: "jimcostafilms" }],
    objective: "Know the shot you want before you cut or animate it.",
    deliverable: "Pick one scene from your own work and list the shot size, angle and move for every shot, with a reason.",
    criteria: ["Every shot has a stated reason","At least four different shot sizes","Camera moves are motivated"]
  },
  {
    id: 'm-06', code: 'S2-STYLE', origin: 'added', type: 'course', level: 'Stage 2', hours: 5,
    title: "Storyboards and Style Frames for Motion",
    source: 'Free YouTube lessons',
    url: 'https://www.youtube.com/watch?v=G1AK-mrDrnw',
    duration: '5 hours',
    videos: [{ id: 'G1AK-mrDrnw', title: "Motion graphics design process: How to create style frames", by: "Milanote" }, { id: '3k7Tj6tcUIs', title: "How To Storyboard For Motion Design", by: "Motion Array Tutorials" }, { id: '43dHC3O_iMU', title: "Designing Style Frames for Motion Design", by: "Kristina ExplainersEasy" }, { id: 'sRMwjqh3cJY', title: "Motion graphics design process: How to make the final animation", by: "Milanote" }, { id: 'vlRmtD1FGlA', title: "The Story to Motion Design Workflow: From Brief to Animation", by: "Styleframe Saturdays" }],
    objective: "Plan motion work the way studios do: board it, design the key frames, then animate.",
    deliverable: "A six panel storyboard and three style frames for one real brief, approved before animation.",
    criteria: ["Storyboard approved before animating","Style frames look like the final piece","Animation matches the style frames"]
  },
  {
    id: 'm-07', code: 'S2-BEAT', origin: 'added', type: 'course', level: 'Stage 2', hours: 3,
    title: "Cutting to Music",
    source: 'Free YouTube lessons',
    url: 'https://www.youtube.com/watch?v=GaIGE3FWUJA',
    duration: '3 hours',
    videos: [{ id: 'GaIGE3FWUJA', title: "How to Edit to the Beat Using Markers in Premiere", by: "Merle Becker" }, { id: 'rZsRYWJ0FCs', title: "Cut to the Music Beat FAST", by: "Javier Mercedes" }, { id: 'Yd2XFVXGiVU', title: "How To Sync Edits to the Music in Premiere Pro 2025", by: "Tigran H." }, { id: '1NpMieBm1ok', title: "How to edit to the beat in Premiere Pro", by: "Video Editing With Finn" }],
    objective: "Make the picture and the music feel like one thing.",
    deliverable: "A 30 second montage cut to a track, with markers on every beat that matters.",
    criteria: ["Cuts land on the beat","Not every beat is cut","Pace changes with the music"]
  },
  {
    id: 'm-08', code: 'S2-LINK', origin: 'added', type: 'course', level: 'Stage 2', hours: 3,
    title: "Premiere Pro and After Effects Together",
    source: 'Free YouTube lessons',
    url: 'https://www.youtube.com/watch?v=oP5oo6gJcus',
    duration: '3 hours',
    videos: [{ id: 'oP5oo6gJcus', title: "How Dynamic Link Works with After Effects and Premiere", by: "Adobe Creative Cloud" }, { id: 'DMWM9vaj7B0', title: "How To Create Dynamic Links Between Premiere Pro and After Effects", by: "Mike Murphy" }, { id: 'kNN_wk40kBY', title: "Premiere Pro and After Effects Dynamic Link: Workflow Tips", by: "FilterGrade" }, { id: 'Hzhv_jx8JrQ', title: "Dynamic Link Tutorial", by: "Ben Wood Animation Studio" }],
    objective: "Move between the two apps without exporting every time.",
    deliverable: "Take one edit, send three shots to After Effects with Dynamic Link, and bring them back finished.",
    criteria: ["No intermediate exports","Changes in After Effects update in Premiere","Project files stay organised"]
  },
  {
    id: 'm-09', code: 'S2-SHORT', origin: 'added', type: 'course', level: 'Stage 2', hours: 4,
    title: "Short-form and Social Video Editing",
    source: 'Free YouTube lessons',
    url: 'https://www.youtube.com/watch?v=5H2gPnRVI_o',
    duration: '4 hours',
    videos: [{ id: '5H2gPnRVI_o', title: "How to Edit Video in Premiere Pro for TikTok, Reels and Shorts", by: "Bolam Unbound" }, { id: 'pq-O1VgEj_4', title: "My Exact Premiere Pro Workflow for Short-Form Content", by: "Chriss Boustedt" }, { id: 'u8E68WsqniU', title: "How to Set Up Premiere Pro for TikTok and Reels", by: "Maxwell Ridgeway" }, { id: 'Z4TvefEhJX8', title: "Edit Viral Hooks Like a Pro in Premiere Pro", by: "Chriss Boustedt" }],
    objective: "Edit for vertical, for the first three seconds, and for people who watch with the sound off.",
    deliverable: "Three 20 second vertical edits of one story, each with a different hook.",
    criteria: ["Hook lands in three seconds","Captions readable on a phone","Safe areas respected"]
  },
  {
    id: 'm-10', code: 'S2-SHADE', origin: 'added', type: 'course', level: 'Stage 2', hours: 6,
    title: "Blender Shading and Procedural Materials",
    source: 'Free YouTube lessons',
    url: 'https://www.youtube.com/watch?v=J5t7gzIfTt0',
    duration: '6 hours',
    videos: [{ id: 'J5t7gzIfTt0', title: "Introduction to Procedural Shader Nodes for Complete Beginners", by: "Ryan King Art" }, { id: '5B244CYX1Tw', title: "Procedural Nodes For Beginners", by: "Ryan King Art" }, { id: '5DM2K0svM-I', title: "Master Procedural Materials In Blender", by: "Extra 3d" }, { id: '9r26hI7_Nms', title: "Procedural Shading: Fundamentals and Beyond", by: "Dr Eye Render" }],
    objective: "Build materials from nodes instead of downloading them.",
    deliverable: "Three procedural materials of your own on one scene.",
    criteria: ["No image textures used","Materials hold up in close-up","Node trees are tidy and named"]
  },
  {
    id: 'm-11', code: 'S2-REEL', origin: 'added', type: 'course', level: 'Stage 2', hours: 3,
    title: "Showreel",
    source: 'Free YouTube lessons',
    url: 'https://www.youtube.com/watch?v=8XNtme1h6EM',
    duration: '3 hours',
    videos: [{ id: '8XNtme1h6EM', title: "7 Showreel Tips to Help You Get Hired", by: "The Video Shop" }, { id: 'yedsKSMD_k8', title: "20 Tips For An Amazing Showreel", by: "Ben Marriott" }, { id: 'Le5ylFHXck0', title: "How to build your Motion Graphics Showreel", by: "Digital Motion Academy" }, { id: '6NuGFzgnUrs', title: "Reacting to Motion Graphics Reels: Showreel Review", by: "Ben Marriott" }],
    objective: "Turn six months of work into one reel people actually finish watching.",
    deliverable: "A 60 to 90 second showreel with your strongest piece first and your name and contact at the end.",
    criteria: ["Starts with the best shot","Cut to music","Each piece labelled with your role"]
  },
  {
    id: 'd-01', code: 'S2-MOGFX', origin: 'added', type: 'course', level: 'Stage 2', hours: 5,
    title: "Animating Your Designs",
    source: 'Free YouTube lessons',
    url: 'https://www.youtube.com/watch?v=abauHdmiOZw',
    duration: '5 hours',
    videos: [{ id: 'abauHdmiOZw', title: "How to animate social media posts in After Effects", by: "Digital Motion Academy" }, { id: 'WzBOY92vanY', title: "Create Social Media Animation in After Effects", by: "Dope Motions" }, { id: 'slbBhLLrCe4', title: "Social Media Pop-up Animation", by: "Skyline Motions" }, { id: 'RFFx92Jk7a4', title: "Animate Motion Graphic Social Media Post", by: "Vijay Gupta" }],
    objective: "Take a finished static post and bring it to life in After Effects.",
    deliverable: "Three of your own static posts animated as 6 second clips.",
    criteria: ["Layout survives the animation","Type stays readable throughout","Exported at platform size"]
  },
  {
    id: 'd-02', code: 'S2-RETOUCH', origin: 'added', type: 'course', level: 'Stage 2', hours: 6,
    title: "Photo Retouching",
    source: 'Free YouTube lessons',
    url: 'https://www.youtube.com/watch?v=9GFPYPl7RJQ',
    duration: '6 hours',
    videos: [{ id: '9GFPYPl7RJQ', title: "Frequency Separation + Dodge & Burn: Professional Retouching Workflow", by: "Nevison Photography" }, { id: '3B69Djm1gIA', title: "Frequency Separation + Dodge & Burn for high end retouching", by: "Roberta Montagnini" }, { id: 'u_9nnvkhIXI', title: "Frequency Separation and Dodge & Burn in Photoshop: Full Tutorial", by: "Ronnix Photography" }, { id: 'erSPHKcSQKA', title: "My Complete Retouching Workflow", by: "Jerry Besong" }],
    objective: "Clean, believable retouching that keeps skin and texture.",
    deliverable: "Retouch one portrait and one product photo, with before and after.",
    criteria: ["Skin texture is kept","No visible patches at 100%","Non-destructive layers"]
  },
  {
    id: 'd-03', code: 'S2-KERN', origin: 'added', type: 'course', level: 'Stage 2', hours: 4,
    title: "Type Detail: Kerning and Pairing",
    source: 'Free YouTube lessons',
    url: 'https://www.youtube.com/watch?v=j6MBrSmi7_M',
    duration: '4 hours',
    videos: [{ id: 'j6MBrSmi7_M', title: "4 Essential Tips for Kerning Type & Lettering", by: "The Futur" }, { id: 'MXdAmttDOz4', title: "Kerning and Tracking Type Explained", by: "Gary Bradley" }, { id: 'djn-bHQ_gLw', title: "How to Pair Fonts Like a Pro", by: "Pariah Burke" }, { id: 'zJH3SXlyi1A', title: "Pairing fonts the EASY way", by: "Learn UI Design" }],
    objective: "The details that make type look professionally set.",
    deliverable: "Kern one wordmark by hand and pair fonts for three different brands.",
    criteria: ["Spacing looks even at small and large size","Each pairing has a clear contrast","Used in a real layout"]
  },
  {
    id: 'd-04', code: 'S2-ICON', origin: 'added', type: 'course', level: 'Stage 2', hours: 6,
    title: "Icons and Illustration",
    source: 'Free YouTube lessons',
    url: 'https://www.youtube.com/watch?v=FUiRufl7vUw',
    duration: '6 hours',
    videos: [{ id: 'FUiRufl7vUw', title: "Adobe Illustrator Illustration for Beginners", by: "Envato Tuts+" }, { id: '3AMZbUW4VYE', title: "Vector Favela Free Illustration Course", by: "Jeremy Mura" }, { id: 'C0f1IRGvmFs', title: "From Concept to Icon: Flat Icon Design in Illustrator", by: "Design with Saad Ahmed" }, { id: 'I7YyZsrWE-k', title: "Illustrating Flat Icons", by: "Adobe Live" }, { id: 'IhAgSPZwl_U', title: "Design a flat icon using Illustrator", by: "The Simple Designers" }],
    objective: "Draw your own icons and simple illustrations instead of searching for them.",
    deliverable: "A set of 12 icons in one style, plus one flat illustration for a brand.",
    criteria: ["All 12 icons share one grid and stroke","Readable at 24px","The illustration uses the brand colours"]
  },
  {
    id: 'd-05', code: 'S2-DECK', origin: 'added', type: 'course', level: 'Stage 2', hours: 4,
    title: "Presentation and Pitch Deck Design",
    source: 'Free YouTube lessons',
    url: 'https://www.youtube.com/watch?v=x-ta0Uls0vE',
    duration: '4 hours',
    videos: [{ id: 'x-ta0Uls0vE', title: "Mastering Pitch Deck Design with The Deckery", by: "MKW Creative Co." }, { id: '0GC1-a1Rao4', title: "Pitch Deck Narrative and Design Workshop", by: "Village Global" }, { id: 'XEc9SpkjBrI', title: "How To Improve Storytelling In A Pitch Deck", by: "Alejandro Cremades" }, { id: 's2rERXHOTpw', title: "How To Nail Your Pitch Deck's Narrative", by: "Alejandro Cremades" }],
    objective: "Design decks that tell a story, since this is how most work gets sold.",
    deliverable: "A 10 slide deck for one of your own projects, designed and ready to present.",
    criteria: ["One idea per slide","Work shown in context","Ends with a decision"]
  },
  {
    id: 'u-01', code: 'S2-UXPROC', origin: 'added', type: 'course', level: 'Stage 2', hours: 6,
    title: "UX Process: Research to Wireframes",
    source: 'Free YouTube lessons',
    url: 'https://www.youtube.com/watch?v=KIWNconZd6E',
    duration: '6 hours',
    videos: [{ id: 'KIWNconZd6E', title: "Best Free UX/UI Design Course with Assignments", by: "Dropout Academy" }, { id: 'DAUh0qR8anw', title: "How to learn UI/UX Design for free as a beginner", by: "Dezinx by Kirtanya" }, { id: 'JkEMg9Ctg0A', title: "Intro to UX Design", by: "Noble Desktop" }, { id: 'MBblN98-5lg', title: "UI UX Design Full Course For Beginners", by: "Intellipaat" }],
    objective: "Follow the real UX process: talk to people, find the problem, sketch, wireframe and test.",
    deliverable: "For one app idea: five user interviews, a problem statement, and a set of wireframes tested with three people.",
    criteria: ["Findings come from real people","Wireframes change after testing","Process is documented"]
  },
  {
    id: 'u-02', code: 'S2-PROTO', origin: 'added', type: 'course', level: 'Stage 2', hours: 6,
    title: "Figma Prototyping and Motion",
    source: 'Free YouTube lessons',
    url: 'https://www.youtube.com/watch?v=0RP1PDu2di0',
    duration: '6 hours',
    videos: [{ id: '0RP1PDu2di0', title: "Motion Design Crash Course: Figma, Smart Animate & UI Animations", by: "Zero To Mastery" }, { id: 'O4e62tbnEFE', title: "Advanced Figma Animation and Prototyping (Free Course)", by: "UIX Design Academy" }, { id: 'KD-EsBfWJmY', title: "Figma tutorial: Prototyping and Interactions", by: "Yariv BE" }, { id: 'eqaahu5-FjY', title: "Figma Course 14: Prototyping and Animation", by: "Joshua Pomeroy" }, { id: 'p0j8CwjBEIM', title: "How to Use Smart Animate in Figma", by: "Soren Iverson" }],
    objective: "Make screens feel real with interactions and motion.",
    deliverable: "A clickable prototype of your UX Process screens with at least three animated interactions.",
    criteria: ["Every main flow can be clicked through","Animations explain, not decorate","Shown to a user and fixed once"]
  },
  {
    id: 'u-03', code: 'S2-SYSTEM', origin: 'added', type: 'course', level: 'Stage 2', hours: 5,
    title: "Figma Design Systems",
    source: 'Free YouTube lessons',
    url: 'https://www.youtube.com/watch?v=L-tpK7Eeuow',
    duration: '5 hours',
    videos: [{ id: 'L-tpK7Eeuow', title: "Design System & Figma Variable Set Up: Full Tutorial", by: "UI Collective" }, { id: 'iLTGLS-vw3k', title: "Figma Design System Setup: Foundations & Variables", by: "Jonathan Waterworth" }, { id: 'HwiHqfax7Uk', title: "Figma tutorial: auto layout & components", by: "Aliena Cai" }, { id: 'SuJOdt-BP-I', title: "Master Auto Layout & Components in Figma", by: "praise onyenwe" }, { id: 'NcQneN8zt5I', title: "Figma Design Best Practices", by: "Kevin Geary" }],
    objective: "Turn your screens into a system others can build from.",
    deliverable: "A small component library with variables, auto layout and variants, used in two screens.",
    criteria: ["Components use auto layout","Colours and type come from variables","Another designer could use it unaided"]
  },
  {
    id: 'd-06', code: 'S2-LEAD2', origin: 'added', type: 'course', level: 'Stage 2', hours: 6,
    title: "Leading a Design Team",
    source: 'Free YouTube lessons',
    url: 'https://www.youtube.com/watch?v=jrm5rVNhZ2I',
    duration: '6 hours',
    videos: [{ id: 'jrm5rVNhZ2I', title: "Design Leadership Skills: One on One Meetings to Build Trust", by: "Headway" }, { id: 'XqmgkYvocYU', title: "Design Leadership Skills: Growing and Managing a Design Team", by: "Headway" }, { id: 'vIaWMnfEzlE', title: "An Absolute Beginner's Guide to Design Leadership", by: "Game Devs of Color Expo" }, { id: 'wySDdnwxtRY', title: "How to give great creative direction to other creatives and designers", by: "Creative Director Studio" }, { id: 'dRjW-bscMVA', title: "Advice for New Creative Directors", by: "Philip VanDusen" }],
    objective: "Run a small team: set direction, hold one to one meetings, and grow the people around you.",
    deliverable: "Run four one to one meetings and one team review, and write down what you changed because of them.",
    criteria: ["Each person leaves knowing their next step", "Direction is given as a question or a reason, not an order", "You wrote down what worked and what did not"]
  }
];

/* ---------- TEAM LEAD TRACK (Blender, Cinema 4D, AI, VFX) ---------- */
const TL_MISSIONS = [
  {
    id: 'tl-01', code: 'TL-3D-1', origin: 'added', type: 'course', level: 'Basics', hours: 8,
    title: "Blender Hard Surface Modeling",
    source: "Free YouTube lessons",
    url: 'https://www.youtube.com/watch?v=zxhaCD-Zlfw',
    duration: '8 hours',
    videos: [{ id: 'zxhaCD-Zlfw', title: "Hard-Surface Modeling in Blender for Beginners (Full Course)", by: "CG Boost" }, { id: 'pSFeDo7aOp4', title: "How to Learn Hard Surface Modelling in Blender", by: "Grant Abbitt" }],
    objective: "Clean modeling is the base of everything else in 3D: booleans, bevels and good topology.",
    deliverable: "One hard-surface object of your own design, fully modeled and rendered.",
    criteria: ["Clean topology with no stray triangles","Bevels catch the light","Rendered on a plain background"]
  },
  {
    id: 'tl-02', code: 'TL-AI-1', origin: 'added', type: 'course', level: 'Basics', hours: 5,
    title: "AI from Zero: Prompting and Free Tools",
    source: "Free YouTube courses",
    url: 'https://www.youtube.com/watch?v=B-qwrTFRCF4',
    duration: '5 hours',
    videos: [{ id: 'B-qwrTFRCF4', title: "Prompt Engineering Made Easy for Beginners", by: "PowerPoint University" }, { id: 'dUulqgLqPBk', title: "Learn Prompt Engineering from Scratch (Full Free Course)", by: "Digital Skills" }, { id: 'XbB3zFuU57g', title: "Prompt Engineering 2026 Full Course (Free)", by: "CA Shivam Palan" }, { id: '8ib4Qnh2HFE', title: "Full AI Prompting Course with Andrew Ng", by: "DeepLearning.AI" }],
    objective: "Start from the very beginning: what a prompt is, how to write a good one, and which free tools to use.",
    deliverable: "A one page prompt guide for your own work, with five prompts that worked and why.",
    criteria: ["Each prompt names subject, style and constraint","Results compared across two free tools","The guide is short enough to reuse"]
  },
  {
    id: 'tl-03', code: 'TL-3D-2', origin: 'added', type: 'course', level: 'Basics', hours: 6,
    title: "Blender Sculpting",
    source: "Free YouTube lessons",
    url: 'https://www.youtube.com/watch?v=KURuPAVJ6hM',
    duration: '6 hours',
    videos: [{ id: 'KURuPAVJ6hM', title: "Sculpting in Blender for Beginners (Full Course)", by: "CG Boost" }, { id: 'Lxem4yMs5Dg', title: "Sculpting for Complete Beginners", by: "Ryan King Art" }, { id: 'lORLr-bt3v0', title: "Blender Character Sculpting for Beginners", by: "Twan Olig" }],
    objective: "Shape organic forms by hand, from a first blob to a finished sculpt.",
    deliverable: "One finished sculpt, from block-out to detail.",
    criteria: ["Big forms before small detail","Clean silhouette from every side","Shown with a simple material"]
  },
  {
    id: 'tl-04', code: 'TL-C4D-1', origin: 'added', type: 'course', level: 'Basics', hours: 7,
    title: "Cinema 4D: Getting Started",
    source: "Free YouTube lessons (the course is free, Cinema 4D itself needs a Maxon licence)",
    url: 'https://www.youtube.com/watch?v=srqJKX8OH0k',
    duration: '7 hours',
    videos: [{ id: 'srqJKX8OH0k', title: "Cinema 4D Jumpstart: Free C4D Course", by: "CG Shortcuts" }, { id: 'lJfX5xS0tew', title: "C4D Quickstart", by: "CG Shortcuts" }, { id: 'bdu7dXAFQg4', title: "Camera Basics", by: "CG Shortcuts" }, { id: '_dz3bGizluc', title: "Cinema 4D Absolute Beginner's Tutorial: Part 1", by: "SOFTER" }, { id: 'EY3jWUA1p20', title: "Easy Cinema 4D Tutorial", by: "Fattu Tutorials" }, { id: 'VKMlvYkAc8Q', title: "The Ultimate Beginners Guide To Cinema 4D in 2026", by: "CG Shortcuts" }],
    objective: "Learn the interface, objects, cameras and a first render in Cinema 4D.",
    deliverable: "A simple still scene you built, lit and rendered yourself.",
    criteria: ["Scene is organised and named","Camera placed on purpose","Rendered at final quality"]
  },
  {
    id: 'tl-05', code: 'TL-C4D-2', origin: 'added', type: 'course', level: 'Intermediate', hours: 6,
    title: "Cinema 4D: MoGraph",
    source: "Free YouTube lessons (the course is free, Cinema 4D itself needs a Maxon licence)",
    url: 'https://www.youtube.com/watch?v=1BICYTY2_0w',
    duration: '6 hours',
    videos: [{ id: '1BICYTY2_0w', title: "Mograph 101: Master the Basics", by: "Ace5 Studios" }, { id: 'KBO0nIk8taE', title: "Cloners, Effectors and Fields", by: "QuickVFX" }, { id: '-z-kQNfWdWg', title: "MoGraph Cloner, Effectors and Fields", by: "Maxon Training Team" }, { id: 'JwMx84b9-Lg', title: "Trigger Animation Using Mograph Effectors", by: "eyedesyn" }, { id: '97AcZAGcCDE', title: "Intro to the Mograph Shader Effector", by: "eyedesyn" }, { id: '7eJoFcYRnDA', title: "Cloner Object and Shader Effector", by: "Michael Balchaitis" }],
    objective: "Make hundreds of objects move together with cloners, effectors and fields.",
    deliverable: "A 10 second looping MoGraph piece built from one cloner.",
    criteria: ["Loops without a visible jump","At least two effectors and one field","Rendered cleanly"]
  },
  {
    id: 'tl-06', code: 'TL-AI-2', origin: 'added', type: 'course', level: 'Intermediate', hours: 6,
    title: "AI Control: ControlNet and Style References",
    source: "Free YouTube lessons",
    url: 'https://www.youtube.com/watch?v=hTSt0yCY-oE',
    duration: '6 hours',
    videos: [{ id: 'WZg3e6B2yPQ', title: "How to use ControlNet. ControlNet for Stable Diffusion Tutorial", by: "Sebastian Kamph" }, { id: 'kT96mgrtQFU', title: "Controlnet Open Pose Stable Diffusion Tutorial In 7 Minutes", by: "Bitesized Genius" }, { id: 'mmZSOBSg2E4', title: "ControlNet Stable Diffusion Updated Full Tutorial", by: "Aigen" }, { id: 'A269uxDhc5s', title: "How to Use and Install Controlnet in ForgeUI", by: "Ai Foundry" }],
    objective: "Steer the result instead of hoping: pose, depth and style references.",
    deliverable: "Five images that follow a reference pose and share one style reference.",
    criteria: ["Pose follows the reference","Style stays consistent across the set","Workflow file saved"]
  },
  {
    id: 'tl-07', code: 'TL-C4D-3', origin: 'added', type: 'course', level: 'Intermediate', hours: 7,
    title: "Cinema 4D: Product Lighting and Rendering",
    source: "Free YouTube lessons (the course is free, Cinema 4D itself needs a Maxon licence)",
    url: 'https://www.youtube.com/watch?v=kN00Z7UsW5U',
    duration: '7 hours',
    videos: [{ id: 'kN00Z7UsW5U', title: "Cinema 4D Product Lighting: From Flat to Premium Renders", by: "Derek Kirk" }, { id: 'fZqLT6_kIk8', title: "Cinema 4D and Physical Render: Product Lighting", by: "HDR Light Studio" }, { id: 'kY827e8dQt4', title: "How to make a Product Visualisation background", by: "Maxon" }, { id: 'su5dQbPkNW8', title: "Visualization in C4D (2 of 4)", by: "Maxon Training Team" }],
    objective: "Light a product so it looks like a campaign shot.",
    deliverable: "One main product render and two alternate lighting setups.",
    criteria: ["Reflections shaped on purpose","Background supports the product","Three clearly different moods"]
  },
  {
    id: 'tl-08', code: 'TL-3D-3', origin: 'added', type: 'course', level: 'Intermediate', hours: 6,
    title: "Blender Geometry Nodes: Procedural Art",
    source: "Free YouTube lessons",
    url: 'https://www.youtube.com/watch?v=_m6bh9O5MJk',
    duration: '6 hours',
    videos: [{ id: '_m6bh9O5MJk', title: "Blender Geometry Nodes for Beginners: Full Course", by: "Jakob Design" }, { id: 'cLI_1S1Nl3w', title: "Blender Geometry Nodes: Turn ANY Mesh into Procedural Art", by: "Jaleed Khan 3D" }, { id: 'vgqtYgrVTRQ', title: "FREE Road Generator: Procedural Geometry Nodes", by: "HuyKhoi2407" }, { id: 'tWvgHbZXCtA', title: "Geometry Nodes for Complete Beginners: Part 1", by: "Ryan King Art" }],
    objective: "Build things that can be changed with a slider instead of redone.",
    deliverable: "A procedural scene with at least three controls that change the result.",
    criteria: ["Controls exposed and named","Nothing hand-placed that should be generated","Setup is tidy"]
  },
  {
    id: 'tl-09', code: 'TL-3D-4', origin: 'added', type: 'course', level: 'Advanced', hours: 6,
    title: "Blender Simulations: Smoke, Cloth and Fluid",
    source: "Free YouTube lessons",
    url: 'https://www.youtube.com/watch?v=2oivpTS5Azs',
    duration: '6 hours',
    videos: [{ id: '2oivpTS5Azs', title: "Blender Smoke Simulation Tutorial for Beginners", by: "VISH 3D" }, { id: '46UcFP3QQQE', title: "2023 Blender Cloth Physics Simulation (Easy)", by: "KennyPhases" }, { id: '5tvoYKukhdc', title: "Simple Cloth Physics Tutorial", by: "Blender Rookie" }, { id: 'DkOrAFihTYA', title: "Ultimate Cloth & Fluid Simulations in Blender", by: "b3dt." }],
    objective: "Add believable physics to your shots.",
    deliverable: "Three simulated elements (smoke, cloth, liquid) in one short shot.",
    criteria: ["Simulations are cached","Scale looks right","Rendered without flicker"]
  },
  {
    id: 'tl-10', code: 'TL-3D-5', origin: 'added', type: 'course', level: 'Advanced', hours: 8,
    title: "Blender Rigging and Character Animation",
    source: "Free YouTube lessons",
    url: 'https://www.youtube.com/watch?v=mapuLpQNSAw',
    duration: '8 hours',
    videos: [{ id: 'mapuLpQNSAw', title: "Full animated character course for Free: The Gameboy Project", by: "Pierrick Picaut" }, { id: '2nlMZx0vp6E', title: "Character Rigging in Blender: Easy Setup for Beginners", by: "Grant Abbitt" }, { id: 'Zx2LtlZqG3g', title: "The QUICKEST way to RIG your Characters", by: "Lewis Animation" }, { id: '4z7G4TyKE9g', title: "Rig and Animate Character in 10 Minutes", by: "Poly Flo" }],
    objective: "Bring a character to life: rig it, pose it and animate it.",
    deliverable: "A rigged character performing a 5 second action.",
    criteria: ["Rig bends without breaking","Action has anticipation and follow through","Rendered and cut into a sequence"]
  },
  {
    id: 'tl-11', code: 'TL-AI-3', origin: 'added', type: 'course', level: 'Advanced', hours: 6,
    title: "Training Your Own LoRA",
    source: "Free YouTube lessons",
    url: 'https://www.youtube.com/watch?v=8AZmT8gS7TI',
    duration: '6 hours',
    videos: [{ id: 'cQLAtDvHZD8', title: "Free FLUX LoRA Training: FluxGym Tutorial", by: "AI Voice Tutor" }, { id: 'OXU72JOPjqc', title: "FluxGym: Simple FLUX LoRA training Web UI with LOW VRAM support", by: "DevsKingdom" }, { id: '1DyfPhIkX78', title: "Fluxgym Full Guide For Flux LoRA Training", by: "Future Thinker" }, { id: 'faAj4n4fDf4', title: "Fluxgym: Training LoRAs", by: "A Latent Place" }],
    objective: "Teach a model your own style or character so results stay on brand. One video trains on a free cloud GPU, so a strong local graphics card is not required.",
    deliverable: "A trained LoRA of one style or character, with ten test images.",
    criteria: ["Training images are curated and captioned","The style holds across ten different prompts","Settings and files documented"]
  },
  {
    id: 'tl-12', code: 'TL-VFX-1', origin: 'added', type: 'course', level: 'Intermediate', hours: 5,
    title: "VFX: Keying and Rotoscoping in After Effects",
    source: "Free YouTube lessons (After Effects is part of the Adobe licence)",
    url: 'https://www.youtube.com/watch?v=L0WTGEqcD4E',
    duration: '5 hours',
    videos: [{ id: 'L0WTGEqcD4E', title: "Easy Green Screen Keying in After Effects", by: "KaiCreative" }, { id: 'aR8D6nBzVB0', title: "Key Green Screen Footage Fast in After Effects", by: "Yeager Film" }, { id: '2b796PpS9y8', title: "Green Screen Keying with Keylight in After Effects CC", by: "What Make Art" }, { id: 'QmgIoRaG6b4', title: "Quick Green Screen Keying Tutorial", by: "Luka Parac" }, { id: 'K-uOFPoIm6U', title: "Advanced Green Screen Keying in After Effects", by: "Advanced Indie VFX" }],
    objective: "Cut a subject cleanly out of footage, whether it is a perfect green screen or not.",
    deliverable: "A keyed shot with a new background and clean edges, plus one hand-rotoscoped shot.",
    criteria: ["No green fringing","Hair and edges look natural","Light on the subject matches the new background"]
  },
  {
    id: 'tl-13', code: 'TL-VFX-2', origin: 'added', type: 'course', level: 'Advanced', hours: 8,
    title: "VFX Compositing in DaVinci Resolve Fusion",
    source: "Free YouTube lessons (DaVinci Resolve is free)",
    url: 'https://www.youtube.com/watch?v=vZdxA_2Dan8',
    duration: '8 hours',
    videos: [{ id: 'vZdxA_2Dan8', title: "FREE 2 Hour Compositing Course For Beginners", by: "The Blenderender" }, { id: 'q2Goepyqyi4', title: "Learn Fusion in DaVinci Resolve: 5h Free Course", by: "VFXstudy" }, { id: 'gaFT_Kj2yeQ', title: "DaVinci Resolve Fusion Tutorial: Motion Graphics and VFX", by: "Kevin Stratvert" }, { id: 'xZSpi51XoJE', title: "Fusion for Production: VFX Compositing", by: "pixeltrain" }],
    objective: "Work node-based, the way film VFX is built, in a free tool.",
    deliverable: "A composited shot that combines footage, a 3D render and an effect.",
    criteria: ["Node tree is tidy and labelled","Colour and grain match across elements","The shot holds up frame by frame"]
  },
  {
    id: 'tl-14', code: 'TL-AI-4', origin: 'added', type: 'course', level: 'Advanced', hours: 5,
    title: "AI Video: Advanced Workflow",
    source: "Free YouTube lessons",
    url: 'https://www.youtube.com/watch?v=htpz-FgzJdM',
    duration: '5 hours',
    videos: [{ id: 'VwMFUbRg70g', title: "Workflow Completo com Kling e Wan", by: "INEMA TDS" }, { id: '0YccN8G7-_A', title: "100% Free AI Video Generator: Kling, Veo and Runway", by: "Zohaib Bodla" }, { id: 'jC2srIYbA78', title: "Character Consistency: A Kling AI Canvas Workflow", by: "Sergio Valdez" }, { id: 'RK-989PgFk4', title: "How to Make Consistent Characters in Veo 3", by: "AI Video School" }, { id: 'D4tzDHwDkhE', title: "Create Cinematic AI Videos with Runway Gen-4 (Full Course)", by: "Tao Prompts" }, { id: 'lfiASPH1lvE', title: "Gen-4 References", by: "Runway Academy" }],
    objective: "Build a repeatable video pipeline: first and last frame control, reference video, and finishing.",
    deliverable: "A 15 second AI sequence with consistent look, finished and graded.",
    criteria: ["Same character and style across shots","First and last frames planned","Graded to match real footage"]
  },
  {
    id: 'tl-15', code: 'TL-CAP', origin: 'added', type: 'course', level: 'Advanced', hours: 10,
    title: "Lead Capstone: 3D, AI and VFX in one piece",
    source: "Internal — the proof of the track",
    url: 'https://www.youtube.com/watch?v=EAjbcod1HRQ',
    duration: '10 hours',
    videos: [{ id: 'EAjbcod1HRQ', title: "Complete Blender Camera Tracking Tutorial: From Footage to Finished VFX", by: "Axel Olsson" }, { id: 'vlRmtD1FGlA', title: "The Story to Motion Design Workflow: From Brief to Animation", by: "Styleframe Saturdays" }, { id: 'vZdxA_2Dan8', title: "FREE 2 Hour Compositing Course For Beginners", by: "The Blenderender" }],
    objective: "Combine everything into one piece that shows the whole range.",
    deliverable: "A 30 second piece with a Blender or Cinema 4D render, an AI element and a VFX shot, ready for the studio reel.",
    criteria: ["Starts from a written brief","All three skills serve the idea","Presented to the team with the reasoning"]
  }
];

/* ---------- THINKING ---------- */
const THINKING_MISSIONS = [
  {
    id: 'ang-01', code: 'THINK-1', origin: 'added', type: 'course', level: 'Foundation', hours: 4,
    title: "Seeing a Problem from Different Angles",
    source: 'Free YouTube lessons',
    url: 'https://www.youtube.com/watch?v=4oMF1F5eEuo',
    duration: '4 hours',
    videos: [{ id: '4oMF1F5eEuo', title: "What is Lateral Thinking? (Easiest Explanation)", by: "Helpful Professor" }, { id: 'o2xgXxGDlL0', title: "10 Ways to use Lateral Thinking for Idea Generation & Problem Solving", by: "Paul Sloane" }, { id: 'BUdempbxbRI', title: "Design Thinking for Beginners: How to Think Like a Graphic Designer", by: "4 The Creatives" }, { id: '1JP59E5oKss', title: "7 Step Creative Process for Graphic Designers", by: "Design With Kellie" }, { id: 'gViIbCzRkv0', title: "Mind Mapping Tutorial: Find Graphic Design Inspiration and New Ideas", by: "Design With Kellie" }, { id: 'dIL15TOv0_4', title: "Concept Ideation & Approach in Design (Ep. 3)", by: "Adobe Creative Cloud" }],
    objective: "Before you design or cut, look at the brief from more than one side: question the obvious answer, map the options, and choose an angle on purpose.",
    deliverable: "Take one real brief and write down five genuinely different angles on it (a mind map plus five one-line concepts). Choose one and say why.",
    criteria: ["Five angles that are really different from each other", "The obvious answer is listed first, then challenged", "The chosen angle is defended in one sentence"]
  }
];

/* ---------- SPECIALISATIONS ----------
   Personal, free, and they start once the shared path is done. */
const BONUS_MISSIONS = [
  {
    id: 'bon-montage', code: 'SPEC-ED', origin: 'added', type: 'course', level: 'Extra skill', hours: 8,
    title: "Advanced Montage",
    source: "Internal — editing as a specialism",
    url: 'https://www.youtube.com/watch?v=2AfnqysJuFI',
    stopName: "Advanced Montage",
    duration: "8 hours",
    videos: [{ id: '2AfnqysJuFI', title: "Enhancing Storytelling with Rhythm & Pacing in Editing", by: "Hollywood Editing Mentor" }, { id: 'CcLarHrGbfo', title: "Video Editing Fundamentals: Cuts, Transitions & Pacing", by: "CodeLucky" }], 
    objective: "Take the editing from EDIT-2 further: structure, rhythm and the kind of cut that carries a whole film on its own.",
    deliverable: "Recut one existing project three ways — built on rhythm, tension and contrast — and present which one earns its place.",
    criteria: ["Each version has a stated structural idea","Cut points are chosen before the timeline opens","One version works on picture alone","You can defend the final choice in a sentence"]
  },
  {
    id: 'bon-blender', code: 'SPEC-3D', origin: 'added', type: 'course', level: 'Extra skill', hours: 10,
    title: "Blender Deep Dive",
    source: "Free YouTube courses",
    url: 'https://www.youtube.com/watch?v=q3q3-iweRZ8',
    stopName: "Blender Deep Dive",
    duration: "10 hours",
    videos: [{ id: 'q3q3-iweRZ8', title: "FREE COURSE: Blender Product Animation — remaining chapters", by: "JB 3D Studio" }, { id: '_m6bh9O5MJk', title: "Blender Geometry Nodes for Beginners — Full Course", by: "Jakob Design" }], 
    objective: "Go past one shot: finish a second product animation chapter and build a procedural scene with Geometry Nodes.",
    deliverable: "A second finished product animation plus one procedural motion graphic, both cut into a sequence.",
    criteria: ["Both pieces rendered and edited together","The Geometry Nodes setup is organised and reusable","Notes on what you would do differently next time"]
  },
  {
    id: 'bon-uiux', code: 'SPEC-UX', origin: 'added', type: 'course', level: 'Extra skill', hours: 10,
    title: "UI/UX Foundations",
    source: "Free YouTube courses (Figma free plan)",
    url: 'https://www.youtube.com/watch?v=cKZEgtQUxlU',
    stopName: "UI/UX",
    duration: "10 hours",
    videos: [{ id: 'cKZEgtQUxlU', title: "Design 101 Crash Course: UX/UI Design and Figma", by: "Zero To Mastery" }, { id: 'mT_Jjn8RJdo', title: "Learn Figma in 6 Hours — Full Course", by: "freeCodeCamp.org" }], 
    objective: "Print and social are about attention. Screens are about what happens next. Learn flows, states and hierarchy for screens people actually use.",
    deliverable: "One small app or landing flow, three screens minimum, with empty, loading, filled and error states.",
    criteria: ["A user flow is drawn before any screen","Tap targets and text sizes checked on a real phone","Every screen has its empty and error state","One round of feedback from someone new"]
  }
];

/* ---------- PEOPLE ---------- */

/* ---------- BADR DIAB — Blender in Arabic ---------- */
const RD_MISSIONS = [
  {
    id: 'rd-01', code: 'BD-01', hours: 8, origin: 'added', type: 'video', level: 'Foundation',
    title: 'Blender Unlocked — Blender in Arabic from Zero',
    source: 'Badr Diab — "Blender Unlocked" (YouTube, Arabic)',
    url: 'https://www.youtube.com/playlist?list=PLe7-KBAqKB_HdY3El5o0syVK7H5V3W-QH',
    duration: '10 episodes',
    objective: 'Learn Blender in Arabic from the first open: the interface, modelling, modifiers, materials, light, camera and animation.',
    deliverable: 'One small 3D scene of a real object (a cup, a bottle, a speaker) modelled, lit and rendered at 1080 × 1350 for a social post.',
    criteria: ['Every episode watched and followed along in Blender', 'The scene uses at least two modifiers', 'Lit with a key light and a fill light, rendered with no noise', 'Saved as a clean .blend file with named objects'],
    videos: [
      { id: 'sudm9TLonSQ', title: 'Blender Unlocked — course intro', by: 'Badr Diab' },
      { id: 'xMHwHUJAjcU', title: 'الحلقة 1 — واجهة البرنامج · User Interface', by: 'Badr Diab' },
      { id: '7sOSChNPFl8', title: 'الحلقة 2 — أساسيات البرنامج · Absolute Basics', by: 'Badr Diab' },
      { id: 'cPPo9gTHmKc', title: 'الحلقة 3 — أول مشروع بليندر · First Blender Project', by: 'Badr Diab' },
      { id: '5uY33z33xBM', title: 'الحلقة 4 — أساسيات الموديلينج · Basics of Modelling', by: 'Badr Diab' },
      { id: '0GJgINECtuA', title: 'الحلقة 5 — الموديفيرز · Modifiers', by: 'Badr Diab' },
      { id: '6AccWRfVtOY', title: 'الحلقة 6 — Rendering, Shading, Texturing', by: 'Badr Diab' },
      { id: 'WBZWYvyk9cE', title: 'الحلقة 7 — الإضاءة · Lighting', by: 'Badr Diab' },
      { id: 'Qc1zJfhgh1o', title: 'الحلقة 8 — الكاميرا · Camera', by: 'Badr Diab' },
      { id: 'tpA2UfJuXLU', title: 'الحلقة 9 — الأنيميشن · Animation', by: 'Badr Diab' }
    ]
  },
  {
    id: 'rd-02', code: 'BD-02', hours: 4, origin: 'added', type: 'video', level: 'Intermediate',
    title: 'Physics for Product Visuals — with Badr Diab',
    source: 'Badr Diab — "VFX & CGI Like a Pro", episodes 18 to 22 (YouTube, Arabic)',
    url: 'https://www.youtube.com/playlist?list=PLe7-KBAqKB_GBa1kK4hatWNcRUipRAzuX',
    duration: '5 episodes',
    objective: 'Use rigid bodies, cloth, particles and smoke to make product shots that move and feel real.',
    deliverable: 'A 5 second product loop: the object from BD-01 with one physics effect (falling pieces, a cloth reveal or particles).',
    criteria: ['The simulation is baked and plays without glitches', 'The motion supports the product, not the other way round', 'Exported as MP4, 1080 × 1350, under 10 seconds'],
    videos: [
      { id: 'wdVapqDXSx4', title: 'الحلقة 18 — Rigid Body Physics', by: 'Badr Diab' },
      { id: '00iaiLKQOqs', title: 'الحلقة 19 — Cloth Physics', by: 'Badr Diab' },
      { id: 'h8Q1YeIOkzA', title: 'الحلقة 20 — Particle Systems', by: 'Badr Diab' },
      { id: 'MsQS_t76YF4', title: 'الحلقة 21 — Dynamic Paint', by: 'Badr Diab' },
      { id: 'CR_MlMQhznQ', title: 'الحلقة 22 — Fluid Smoke', by: 'Badr Diab' }
    ]
  }
];

/* ---------- ROAA ---------- */
const HEROES = [
  {
    id: 'roaa', name: 'Roaa Mohamed', title: 'Designer — 3D, UI/UX & Creative',
    rank: 'Junior', target: 'Mid-level',
    tagline: 'From junior to a mid-level designer in six months: 3D, UI/UX, Photoshop design and creative direction.',
    skills: [
      { name: '3D · Blender', ar: 'ثري دي', goal: 'Models, lights and renders a product scene on her own, and adds simple motion and physics.' },
      { name: 'UI/UX · Figma', ar: 'يو آي / يو إكس', goal: 'Takes a screen from research and wireframes to a clickable prototype built on components.' },
      { name: 'Design · Photoshop', ar: 'تصميم وفوتوشوب', goal: 'Clean retouching, compositing and social layouts that hold type, colour and grid.' },
      { name: 'Creative Direction', ar: 'كرييتيف دايركشن', goal: 'Reads a brief, builds a moodboard, pitches a concept and takes feedback without losing the idea.' }
    ],
    path: [
      { name: 'The Brief & Moodboards', level: 'Foundation', tagline: 'Read the brief properly, then find the look before opening any app.', courses: ['core-07', 'frg-01'] },
      { name: 'Design: Typography', level: 'Foundation', tagline: 'Hierarchy first, then the kerning and pairing that make type look professional.', courses: ['core-04', 'd-03'] },
      { name: 'Design: Colour', level: 'Foundation', tagline: 'Turn colour from instinct into a system you can explain.', courses: ['core-06'] },
      { name: 'Design: Layout & Grids', level: 'Foundation', tagline: 'Grids and composition, so every layout has a reason.', courses: ['des-03'] },
      { name: 'Photoshop: Craft', level: 'Foundation', tagline: 'Layers, masks, smart objects and a clean file every time.', courses: ['des-01'] },
      { name: 'Photoshop: Retouching & Manipulation', level: 'Intermediate', tagline: 'Skin, products and composites that look real.', courses: ['d-02', 'frg-03', 'core-05'] },
      { name: 'Design: Social & Campaigns', level: 'Intermediate', tagline: 'Posts that work alone and as a system someone else can reuse.', courses: ['frg-05', 's2-07'] },
      { name: 'UI/UX: Foundations', level: 'Foundation', tagline: 'Design for screens people actually use.', courses: ['bon-uiux'] },
      { name: 'UI/UX: Research to Wireframes', level: 'Intermediate', tagline: 'Talk to users, map the flow, then wireframe it.', courses: ['u-01'] },
      { name: 'UI/UX: Prototypes & Design Systems', level: 'Mid-level', tagline: 'Make screens feel real, then turn them into components.', courses: ['u-02', 'u-03'] },
      { name: 'Creative Direction: Art Direction', level: 'Intermediate', tagline: 'Build a visual language, then turn an idea into a campaign.', courses: ['des-07', 'des-08'] },
      { name: 'Creative Direction: Thinking & Feedback', level: 'Mid-level', tagline: 'See a problem from more than one side, present it, and take critique.', courses: ['ang-01', 'core-08', 'core-09'] },
      { name: 'Creative Direction: AI as a Tool', level: 'Intermediate', tagline: 'A free AI workflow for concepts, with a style that stays consistent.', courses: ['des-09', 'des-10'] },
      { name: '3D: Blender with Badr Diab', level: 'Foundation', tagline: 'Blender in Arabic from zero to your first rendered scene.', courses: ['rd-01'] },
      { name: '3D: Light, Materials & Physics', level: 'Intermediate', tagline: 'Make it look real, then make it move.', courses: ['lad-06', 'rd-02'] },
      { name: '3D: Product Visuals', level: 'Mid-level', tagline: 'Product shots and motion graphics in Blender for real clients.', courses: ['lad-09'] },
      { name: 'Capstone & Portfolio', level: 'Mid-level', tagline: 'One brand, one campaign, written up as case studies.', courses: ['des-12', 's2-01'] }
    ]
  }
];

/* ---------- ARABIC OPTION — Egyptian and Arab creators, per course ---------- */
const AR_OPTIONS = {
 "core-07": [
  {
   "id": "B7DaUm2MRQs",
   "title": "Brief - يعني ايه بريف",
   "by": "Amir Mohamed"
  },
  {
   "id": "WaOq7lgi4gc",
   "title": "فهم البريف ومراحل تنفيذ التصميم - كورس تصميم الإعلانات",
   "by": "MoArt"
  },
  {
   "id": "B1EHp_agZxM",
   "title": "إزاي تطلع فكرة إعلان (الProcess من أول البريف لحد الفكرة)",
   "by": "What The Fekr"
  }
 ],
 "frg-01": [
  {
   "id": "C3tnmzWHPes",
   "title": "Mood Board | يعني ايه موود بورد؟",
   "by": "Mood Board - موود بورد"
  },
  {
   "id": "ZRaGonZXCLw",
   "title": "أساسيات كتابة الـ Prompt وصناعة الـ Mood Board (ChatGPT, Freepik, Canva)",
   "by": "Khaled Azmy"
  }
 ],
 "core-04": [
  {
   "id": "tGdSVmtwFk0",
   "title": "اساسيات التايبوجرافي | الدرس الاول: انواع الخطوط",
   "by": "AHMED MOSTAFA"
  },
  {
   "id": "FFA1qI06BdQ",
   "title": "كل أسرار التايبوجرافي في فيديو واحد: تصميم نصوص احترافية | خطة الـ PSD - حلقة 5",
   "by": "Orange Square"
  },
  {
   "id": "iMrXclwIIdI",
   "title": "احترف التايبوجرافي في الجرافيك ديزاين | Typography in Design",
   "by": "FatGraphics"
  },
  {
   "id": "w5fClbhdD5I",
   "title": "08 | شرح الـTypography للمصممين | دليلك الشامل | أنواع الخطوط واختيار فونت اللوجو عملياً",
   "by": "كمال وحيد - Kamal Waheed"
  }
 ],
 "d-03": [
  {
   "id": "9MELINHvIDU",
   "title": "اتخصص في البورتفليو ولا اخليه فيه كل حاجة؟ ازاي اختار الخطوط المناسبة للتصميم ؟ | الرد على الأسئلة 3",
   "by": "Nour Design"
  },
  {
   "id": "GT7TCsFz6cc",
   "title": "أساسيات التايبوجرافي العربي والشعارات النصية | ورشة حبراير | ستوديو رفيق",
   "by": "Rafeeq"
  }
 ],
 "core-06": [
  {
   "id": "wHCauzqO3kk",
   "title": "!!أية سر اختيار الالوان المناسبة للتصميم ؟؟و ما هى نظرية الالوان",
   "by": "Nour Design"
  },
  {
   "id": "Vk7apgX3PAs",
   "title": "ازاي تحترف نظرية الألوان | Color Theory in Graphic Design",
   "by": "FatGraphics"
  },
  {
   "id": "mWYq_GJHxkI",
   "title": "أساسيات الألوان في التصميم (نظرية الألوان وعناصر)",
   "by": "Ahmad Sekmani"
  }
 ],
 "des-03": [
  {
   "id": "_fBfFz6b8dU",
   "title": "السر اللي بيخلي أي تصميم متناسق! (شرح الجريد ببساطة)",
   "by": "Aya Ebrahim"
  },
  {
   "id": "V_cGBPtBGhI",
   "title": "اعرف أنواع الجريدز في الجرافيك ديزاين | Layout Grids Explained",
   "by": "FatGraphics"
  },
  {
   "id": "RcQtd1eUGuk",
   "title": "ازاي توصل لمستوي جديد في التصميم مع أسرار الـ Layout الاحترافية الجزء الأول",
   "by": "FatGraphics"
  },
  {
   "id": "B4BmtW_lx2g",
   "title": "قواعد التكوين الإحترافي مع بعض المفاهيم الأساسية | كورس كامل !",
   "by": "Orange Square"
  }
 ],
 "des-01": [
  {
   "id": "WlTsKiVwZAM",
   "title": "كورس فوتوشوب كامل من الصفر للمبتدئين، 4 ساعات شرح تفصيلي",
   "by": "Nour Design"
  },
  {
   "id": "yD66BBLtcM8",
   "title": "تعليم الفوتوشوب فى ساعتين ونصف | كورس فوتوشوب كامل",
   "by": "Amr Atallah - عمرو عطاالله"
  },
  {
   "id": "Xxpn37-DB_E",
   "title": "02 |ازاي اتعامل مع الفوتوشوب لأول مره ؟ | كورس فوتوشوب كامل",
   "by": "AHMED MOSTAFA"
  },
  {
   "id": "nnRQiSQ7Z_M",
   "title": "04 | مفهوم القناع في الفوتوشوب | كورس فوتوشوب كامل",
   "by": "AHMED MOSTAFA"
  }
 ],
 "d-02": [
  {
   "id": "5OFRMSo_Y58",
   "title": "أهم الأسرار لتعليم الريتاتش ومعالجة البشرة بشكل احترافي مثل الصورين وبوسترات الأفلام",
   "by": "Ahmed Hamdy - احمد حمدي"
  },
  {
   "id": "w__r_F1FwNY",
   "title": "تسريب أسرار و تكنيك ريتاتش المحترفين بالفوتوشوب معلومات لأول مره علي اليوتيوب /photoshop",
   "by": "Hesham Etsh"
  },
  {
   "id": "NwmtzpT8Ea8",
   "title": "كورس ريتاتش ميكب بالفوتوشوب واداة بيوتي ريتاتش من الصفر وحتي الاحتراف",
   "by": "Osama Mohamed HD"
  }
 ],
 "frg-03": [
  {
   "id": "Yd01lGn8AbM",
   "title": "من مبتدء إلى محترف في دمج الصور وتصحيح الالوان بالفوتوشوب ! Color matching in photoshop",
   "by": "Nour Design"
  },
  {
   "id": "eyPLsXhg6XI",
   "title": "شرح تفصيلي لتصميم دمج بالفوتوشوب بدون ملل Tutorial Photo manipulation",
   "by": "Ahmed Hamdy - احمد حمدي"
  }
 ],
 "core-05": [
  {
   "id": "-a1f9XHQX28",
   "title": "شرح تفصيلي لتصميم دمج بالفوتوشوب Full Tutorial Photo manipulation - The mysterious elephant",
   "by": "Nour Design"
  },
  {
   "id": "kSYtWFeE-lc",
   "title": "10 نصايح لتصميماتك كنت اتمنى حد يقولهملي! Photo Manipulation tips",
   "by": "Nour Design"
  }
 ],
 "frg-05": [
  {
   "id": "ggHH0HUBKS0",
   "title": "تصميم سوشيال ميديا بالتفصيل 6 - Photoshop Tutorials | social media post 6",
   "by": "Ahmed Shakshak - أحمد شكشك"
  },
  {
   "id": "LD5kTKLzEeo",
   "title": "تعالى نصمم إعلان عصير احترافي بالفوتوشوب - خطوة بخطوة",
   "by": "Nour Design"
  },
  {
   "id": "gbuQ2e2Tf7s",
   "title": "شرح 6 تصاميم سوشيال ميديا بالفوتوشوب | تصميم اعلانات للجيم",
   "by": "Amr Gaber - عمرو جابر"
  }
 ],
 "s2-07": [
  {
   "id": "trMVZ3KTeak",
   "title": "تصميم بوستات سوشيال ميديا احترافية باستخدام Grid في فوتوشوب | دليل شامل 2025",
   "by": "Wael Graphics"
  },
  {
   "id": "UI_iBi4t_a0",
   "title": "ازاي تصمم كامبين من الصفر ! مع شوية أسرار هتنقل مستواك نهائياً",
   "by": "Ahmed Hamdy - احمد حمدي"
  },
  {
   "id": "0lq2GEt3FLU",
   "title": "دليلك الكامل لتصميمات السوشيال ميديا بكل التفاصيل",
   "by": "Medhat Labib"
  }
 ],
 "bon-uiux": [
  {
   "id": "MJDPFYe_0g0",
   "title": "كورس تعلم الـ UI Design من الصفر للاحتراف | الحلقة الأولى المقدمة",
   "by": "Ehab Fayez"
  },
  {
   "id": "YQ8kgnIVLMw",
   "title": "كورس تعلم الـ UI Design من الصفر للاحتراف | الحلقة الثالثه ايه الجهاز الي محتاجه؟",
   "by": "Ehab Fayez"
  },
  {
   "id": "1SfKlnZxdNw",
   "title": "كورس تعلم الـ UI Design من الصفر للاحتراف | الحلقة الرابعه كل حاجه محتاج تعرفها عن الالوان Color",
   "by": "Ehab Fayez"
  },
  {
   "id": "IgcyqReaUb8",
   "title": "كورس تعلم الـ UI Design من الصفر للاحتراف | الحلقة الخامسة كل حاجه محتاج تعرفها عن النصوص Typography",
   "by": "Ehab Fayez"
  },
  {
   "id": "kr7ExgMWmAY",
   "title": "كورس تعلم الـ UI Design من الصفر للاحتراف | الحلقة السادسة كل حاجه عن المسافات UI Spacing",
   "by": "Ehab Fayez"
  },
  {
   "id": "gJ5SHjWMTyE",
   "title": "كورس تعلم الـ UI Design من الصفر للاحتراف | الحلقة السابعة كل حاجه عن الـ UI Layout الجزء الاول",
   "by": "Ehab Fayez"
  },
  {
   "id": "-zkYtn7cIew",
   "title": "تعلم فيجما في 75 دقيقة || كراش كورس فيجما مجاني || FREE Figma Crash Course",
   "by": "Pixilence"
  }
 ],
 "u-01": [
  {
   "id": "M6FfVwW6Bw0",
   "title": "إزاي بيفكر مصمم الـ UX؟ الـ 5 مراحل لأي منتج ناجح | UI/UX #2",
   "by": "Zyad Toson"
  },
  {
   "id": "5vV4LqqWcRw",
   "title": "درس 3 - UX UI Research - مرحله الدراسه والبحث",
   "by": "Marwa Kamal"
  },
  {
   "id": "La2cb9wZfGU",
   "title": "Wireframesازاي تعمل | UX UI Course [بالعربي]",
   "by": "Asma"
  },
  {
   "id": "ugUEAuQdDJk",
   "title": "إزاي تبدأ مشروع UI/UX من الصفر — حلقة 20 | كورس UI/UX",
   "by": "Zyad Toson"
  }
 ],
 "u-02": [
  {
   "id": "1hJjyL0o7vg",
   "title": "شرح الـ Prototype في فيجما - Figma Prototyping Tutorial",
   "by": "Islam Hefney"
  },
  {
   "id": "DikD1foHcWU",
   "title": "كورس فيجما بالعربي 24 | شرح كامل للبروتوتايب بداخل برنامج فيجما \"Prototype\"",
   "by": "عادل جبر"
  },
  {
   "id": "BmnKevgLyc8",
   "title": "شرح البروتايب في فيجما خطوة بخطوة — حلقة 17 | كورس UI/UX",
   "by": "Zyad Toson"
  }
 ],
 "u-03": [
  {
   "id": "_SK2L3Nns_s",
   "title": "شرح Design System - Part 1 Foundations",
   "by": "Islam Hefney"
  },
  {
   "id": "UoLIxC750ls",
   "title": "How to create a design system - ازاي تعمل ديزاين سيستم وايه مميزاته",
   "by": "Ehab Fayez"
  },
  {
   "id": "3L_PRtlDyAg",
   "title": "كل حاجة عن اوتو لاي اوت في فيجما - Everything About Auto Layout in Figma",
   "by": "Islam Hefney"
  },
  {
   "id": "FeSWuQ2sW9E",
   "title": "تطبيق عملي على Auto Layout في Figma — حلقة 13 | كورس UI/UX بالعربي",
   "by": "Zyad Toson"
  }
 ],
 "des-07": [
  {
   "id": "hFEtBCczEAI",
   "title": "كل اللي محتاج تعرفه عن الـ Art Direction في فيديو واحد!",
   "by": "Orange Square"
  },
  {
   "id": "x_XeMmG90pE",
   "title": "شغلك كله شبه بعض ؟ كورس كامل عن الارت دايركشن",
   "by": "Medhat Labib"
  },
  {
   "id": "pbL1R6RE9-o",
   "title": "ايه هو الـ Art Direction وازاي الـArt Director بيفكر في الحملة الإعلانية ؟",
   "by": "Nasr Design - نصر ديزاين"
  },
  {
   "id": "p3xV6X4ml-s",
   "title": "ازاي تبقي ارت ديركتور في شركة اعلانات؟ | Art Director",
   "by": "AHMED MOSTAFA"
  }
 ],
 "des-08": [
  {
   "id": "cPVcjkcq5Ic",
   "title": "إزاي تطلع فكرة إعلان؟ | 20 طريقة للتفكير الإبداعي من الصفر",
   "by": "farouk elkady"
  },
  {
   "id": "GYrJvYef9ec",
   "title": "اتعلم إخراج وكتابة الإعلانات من علي علي - Learn advertising from Ali Ali",
   "by": "What The Fekr"
  },
  {
   "id": "-kUC1Z_dXoU",
   "title": "ايه هيا وظيفه الـ creative director ؟",
   "by": "Ahmad Tawfeeq"
  }
 ],
 "ang-01": [
  {
   "id": "tg54J5eY8wE",
   "title": "أزاي تطلع بافكار جديدة",
   "by": "CART CODE  -- د. حسن المراغي"
  },
  {
   "id": "givVVM522_A",
   "title": "الفرق بين ال Art Direction VS Concept",
   "by": "farouk elkady"
  }
 ],
 "core-08": [
  {
   "id": "6IrbUM9xbRU",
   "title": "تعلم كيف تقدم تصميمك للعميل باحترافية | كواليس عرض الهوية على العميل وتبرير القرارات التصميمية",
   "by": "Rafeeq"
  },
  {
   "id": "iSRlpMxAurw",
   "title": "كيف تقدم الهوية البصرية للعميل بأسلوب احترافي - Brand Identity Presentation مع ماجد سرية",
   "by": "Shoair Community"
  },
  {
   "id": "cDzYVBqwGlY",
   "title": "أسهل طريقة تعرض بيها شغلك | وإزاي تبعته للعميل صح؟ (عمل بورتفوليو احترافي)",
   "by": "Designawy"
  }
 ],
 "core-09": [
  {
   "id": "SvQKNqXgRc4",
   "title": "إزاي تتعامل مع الـ Feedback | الوصفة السحرية (حلقة ١١)",
   "by": "بريف مفتوح"
  },
  {
   "id": "ul80ya_OAgs",
   "title": "عقدة \"كبر اللوجو شوية\": إزاي تقنع العميل من غير ما تبوظ التصميم",
   "by": "FatGraphics"
  }
 ],
 "des-09": [
  {
   "id": "wgZZ3wqiSq0",
   "title": "أبدأ منين وأتعلم أية؟ دليلك الشامل لتعلم التصميم بالذكاء الصناعي.",
   "by": "Nour Design"
  },
  {
   "id": "y69pS3Rief4",
   "title": "ازاي تستخدم الذكاء الاصطناعي في التصميمات بسهولة خطوة بخطوة",
   "by": "Ahmed Mounir"
  },
  {
   "id": "Jf6p209d6aM",
   "title": "كورس التصميم بالذكاء الاصطناعي AI مجهود اقل جوده اعلي سرعة التنفيذ |AI design course",
   "by": "MR_GRD"
  }
 ],
 "des-10": [
  {
   "id": "M3VFpDFgoSM",
   "title": "ابتكار شخصيات متسقة في Midjourney (شرح مبسط!)",
   "by": "Future Factors AI"
  },
  {
   "id": "SSUtWOlCI-w",
   "title": "تعلم Midjourney من الصفر دليل سهل للمبتدئين",
   "by": "Learning Heroes"
  }
 ],
 "lad-06": [
  {
   "id": "a-IdD-RGb4Q",
   "title": "أساسيات الإضاءة في البلندر | Lighting in Blender 3D",
   "by": "Ali Khadoor"
  },
  {
   "id": "MUVeQn139mY",
   "title": "كل ما تحتاج لمعرفته عن الشيدر في بلندر",
   "by": "Ali Khadoor"
  },
  {
   "id": "pH5ZBU8S1Os",
   "title": "ازاي تستخدم HDRI في بلندر للمبتدئين | إضاءة واقعية في 4 دقايق",
   "by": "Shawky 3D"
  }
 ],
 "lad-09": [
  {
   "id": "7jl9afO0E4Q",
   "title": "MASTER 3D PRODUCT ANIMATION : Step-by-Step Tutorial بالعربى",
   "by": "Seif Hussam3D"
  },
  {
   "id": "Jr-fW2p_yJE",
   "title": "3D PERFUME SCENE : Step-by-Step Tutorial بالعربى",
   "by": "Seif Hussam3D"
  },
  {
   "id": "S8V5LZf9mUc",
   "title": "3d Product in Blender اتعلم تصميم اعلانات المنتجات علي بلندر بالعربي",
   "by": "GraphicMind  Studio"
  }
 ],
 "des-12": [
  {
   "id": "4p87PLwFExI",
   "title": "ازاي تعمل هوية بصرية وتستخدمها | Brand Identity خطوة بخطوة - الجزء الأول",
   "by": "FatGraphics"
  },
  {
   "id": "_jPqkDucANA",
   "title": "10 | تصميم هوية بصرية كاملة من الصفر وتطبيقها على موكابس | تريكاتAi وتحويل اللوجو 3D",
   "by": "كمال وحيد - Kamal Waheed"
  },
  {
   "id": "lbbxs7vbMQY",
   "title": "كورس تصميم الهويات البصرية",
   "by": "Hwthr™"
  }
 ],
 "s2-01": [
  {
   "id": "BXgne-9oKh4",
   "title": "ازاي تعمل بورتفليو قوي ؟!",
   "by": "Nour Design"
  },
  {
   "id": "BUyPgQlNQuE",
   "title": "شرح موقع بيهانس بالتفصيل | دليلك الشامل عليه وإزاي تعرض شغلك بطريقة إحترافية وجذابة | Behance",
   "by": "Orange Square"
  },
  {
   "id": "j2t4UKDOL2s",
   "title": "دليلك الكامل لتعلم موقع Behance | ازاي تعمل Portfolio احترافي كمصمم",
   "by": "Omar Atef"
  },
  {
   "id": "hF1Kc4bTkP8",
   "title": "اعرض مشروعك الـ UI/UX على Behance كالمحترفين! (شرح كامل) | كورس فيجما الدرس 32",
   "by": "Safaa Saeed"
  }
 ]
};
