// All site content lives here. Desktop windows and the mobile
// interface both render from these structures, so a fact is
// written once and stays consistent everywhere.

const profile = {
  name: "Jakob Szarkowicz",
  role: "Computer science student · Working student at dSPACE · Photographer",
  location: "Altenbeken, Germany",
  email: "contact@szark.org",
  summary: [
    "B.Sc. computer science student at the University of Paderborn (2025–2028) with a focus on theoretical computer science, formal methods and logic, and quantum computing. Scholar of the Studienstiftung des deutschen Volkes since October 2025.",
    "Working student in software development at dSPACE in Paderborn since October 2025: feature development for ConfigurationDesk, test-environment setup, and automation with Python, PowerShell and YAML around MATLAB/Simulink workflows. Internship at dSPACE in June 2024 (model-based development, TargetLink, C#/.NET).",
    "Outside university and work: mathematics and computer science tutor since 2022, lifeguard and swimming coach with the DLRG since 2023, photographer (Leica T and analogue Yashica) with a portfolio at szark.org, and FIDE Arena International Master in chess.",
  ],
  facts: [
    { label: "Study", value: "B.Sc. Computer Science, University of Paderborn" },
    { label: "Focus", value: "Theoretical CS · Formal methods · Quantum computing" },
    { label: "Scholarship", value: "Studienstiftung des deutschen Volkes" },
    { label: "Work", value: "Working student, software development, dSPACE" },
    { label: "Abitur", value: "Goerdeler-Gymnasium Paderborn, 2025, grade 1.2" },
    { label: "Languages", value: "German (native) · English C1 · French B2 · Polish B2" },
  ],
};

const navLinks = [
  { id: 1, name: "Projects", type: "finder" },
  { id: 2, name: "About", type: "about" },
  { id: 3, name: "Contact", type: "contact" },
  { id: 4, name: "Resume", type: "resume" },
];

const navIcons = [
  { id: 1, img: "/icons/wifi.svg" },
  { id: 2, img: "/icons/search.svg" },
  { id: 3, img: "/icons/user.svg" },
  { id: 4, img: "/icons/mode.svg" },
];

// Dock = apps. Desktop folders = featured projects. Menu bar =
// navigation. Each thing has exactly one home, so no icon appears
// twice with different behaviour.
const dockApps = [
  { id: "finder", name: "Projects", icon: "finder.png", canOpen: true },
  { id: "safari", name: "Writing & Links", icon: "safari.png", canOpen: true },
  { id: "photos", name: "Gallery", icon: "photos.png", canOpen: true },
  { id: "contact", name: "Contact", icon: "contact.png", canOpen: true },
  { id: "terminal", name: "Terminal", icon: "terminal.png", canOpen: true },
  { id: "resume", name: "Resume", icon: "pdf.png", canOpen: true },
];

// Live websites presented as apps (Dock on desktop, Home Screen on
// phones). Clicking opens the site in a new tab, like a web app.
const webApps = [
  {
    id: "szark",
    name: "szark.org",
    href: "https://szark.org",
    glyph: "S",
    bg: "linear-gradient(145deg, #2a6b80, #14343f)",
    tagline: "Photography portfolio — photos paired with poems",
  },
  {
    id: "yinyang",
    name: "Yīnyáng",
    href: "https://yingyang.jsz1.me",
    glyph: "阴",
    bg: "linear-gradient(145deg, #f5f0e6, #d8cfba)",
    fg: "#1c1c1e",
    tagline: "Chinese vocabulary trainer (web demo)",
  },
  {
    id: "zettel",
    name: "zettel",
    href: "https://zettel.jsz1.me",
    glyph: "Z",
    bg: "linear-gradient(145deg, #3b3f46, #17181c)",
    tagline: "Markdown editor that runs in the browser",
  },
];

// Writing and outward links, shown in the Safari window.
const blogPosts = [
  {
    id: 1,
    date: "szark.org",
    title: "Photography portfolio — photos paired with poems",
    excerpt: "My public portfolio: analogue and digital photography, each picture with a poem. Built and maintained by me.",
    image: "/images/project-2.png",
    link: "https://szark.org",
  },
  {
    id: 2,
    date: "GitHub",
    title: "Code — Sharkofwitch on GitHub",
    excerpt: "Repositories for the projects on this desktop, from RetroNotebook's interpreter to UniNav's campus map.",
    image: "/images/blog1.png",
    link: "https://github.com/Sharkofwitch",
  },
  {
    id: 3,
    date: "Dec 22, 2023",
    title: "Einführung in die Objektorientierte Programmierung",
    excerpt: "An early article from my school blog explaining object-oriented programming (in German).",
    image: "/images/blog4.png",
    link: "https://informatikblog8.wordpress.com/2023/12/22/einfuhrung-in-die-objektorientierte-programmierung/",
  },
];

const techStack = [
  { category: "Languages", items: ["Python", "Java", "C#", "TypeScript", "JavaScript", "SQL", "Bash", "PowerShell"] },
  { category: "Web", items: ["Next.js", "React", "REST APIs", "Tailwind CSS", "Vercel"] },
  { category: "Engineering", items: ["MATLAB/Simulink", "TargetLink", "ConfigurationDesk", "Scrum", "CI"] },
  { category: "Tools", items: ["Git", "GitHub Actions", "Neovim", "VS Code", "IntelliJ", "Docker (basics)", "Azure DevOps (basics)"] },
  { category: "Scientific", items: ["LaTeX", "Typst", "Obsidian Zettelkasten", "Anki", "Zotero"] },
  { category: "Systems", items: ["Linux", "macOS", "Windows", "Self-hosted Jellyfin", "Local AI models (Ollama)"] },
];

const socials = [
  { id: 1, text: "GitHub", icon: "/icons/github.svg", bg: "#24292f", link: "https://github.com/Sharkofwitch" },
  { id: 2, text: "Photography", icon: "/icons/camera.svg", bg: "#1d4e5f", link: "https://szark.org/" },
  { id: 3, text: "Instagram", icon: "/icons/instagram.svg", bg: "#b04a6b", link: "https://www.instagram.com/szark_org/" },
  { id: 4, text: "LinkedIn", icon: "/icons/linkedin.svg", bg: "#0a66c2", link: "https://www.linkedin.com/in/szark" },
  { id: 5, text: "ORCID iD", icon: "/icons/orcid.svg", bg: "#7a9a2e", link: "https://orcid.org/0009-0005-4690-8860", wide: true },
];

const photosLinks = [
  { id: 1, icon: "/icons/gicon1.svg", title: "Library" },
  { id: 2, icon: "/icons/gicon5.svg", title: "Favorites" },
  { id: 3, icon: "/icons/gicon4.svg", title: "Analogue" },
  { id: 4, icon: "/icons/camera.svg", title: "Digital" },
];

const gallery = [
  { id: 1, img: "/images/gal2.png", caption: "Photograph 1", tags: ["favorites", "digital"] },
  { id: 2, img: "/images/gal1.png", caption: "Photograph 2", tags: ["favorites", "analogue"] },
  { id: 3, img: "/images/gal6.png", caption: "Photograph 3", tags: ["digital"] },
  { id: 4, img: "/images/gal5.png", caption: "Photograph 4", tags: ["favorites", "analogue"] },
  { id: 5, img: "/images/gal3.png", caption: "Photograph 5", tags: ["analogue"] },
  { id: 6, img: "/images/gal4.png", caption: "Photograph 6", tags: ["digital"] },
];

// Curated from github.com/Sharkofwitch. Private repositories are
// never linked; where a live demo exists, the demo is the link.
const projects = [
  {
    id: "szark-org",
    name: "szark.org",
    group: "featured",
    year: "2024 — today",
    tagline: "Photography portfolio pairing photos with poems.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    description: [
      "My photography portfolio: analogue (Yashica) and digital (Leica T) photographs, each paired with a poem.",
      "Designed, built and maintained by me — custom design system, light and dark mode, contact form with its own mail setup, and search-engine basics. Deployed on Vercel from GitHub with preview builds for every change.",
    ],
    links: [
      { label: "szark.org", href: "https://szark.org" },
      { label: "Repository", href: "https://github.com/Sharkofwitch/portfolio" },
    ],
    image: "/images/project-2.png",
  },
  {
    id: "retro-notebook",
    name: "RetroNotebook",
    group: "featured",
    year: "2025 — today",
    tagline: "Desktop notebook for code and maths with its own interpreter and debugger.",
    stack: ["Python", "PySide6", "Interpreter", "Debugger"],
    description: [
      "A retro-styled desktop notebook for learning programming and mathematics: code and maths cells, an integrated Python/Java workflow, and its own small interpreter with test cells and a step debugger.",
      "Includes a custom .rnb file format, MathJax rendering, local storage, minigames, and CRT/scanline styling. Version 1.4.0.",
    ],
    links: [{ label: "Repository", href: "https://github.com/Sharkofwitch/RetroNotebook" }],
    image: "/images/project-1.png",
  },
  {
    id: "uninav",
    name: "UniNav",
    group: "featured",
    year: "2025",
    tagline: "Campus navigation for the University of Paderborn.",
    stack: ["Next.js", "TypeScript", "Leaflet", "Pannellum"],
    description: [
      "Interactive campus map for the University of Paderborn with room search across buildings and floors.",
      "360° panoramas for orientation inside buildings, plus an admin panel for maintaining locations.",
    ],
    links: [{ label: "Repository", href: "https://github.com/Sharkofwitch/UniNav" }],
  },
  {
    id: "yinyang",
    name: "Yīnyáng",
    group: "featured",
    year: "2026",
    tagline: "Chinese vocabulary trainer built around my own course word lists.",
    stack: ["Swift", "iPhone", "Web demo"],
    description: [
      "A calm German-language app for learning Chinese vocabulary from my own course lists, built for iPhone with a web edition.",
      "The repository is private; the web demo is public and shows the current state of testing.",
    ],
    links: [{ label: "Web demo", href: "https://yingyang.jsz1.me" }],
  },
  {
    id: "zettel",
    name: "zettel",
    group: "projects",
    year: "2026",
    tagline: "Markdown editor that runs entirely in the browser.",
    stack: ["TypeScript", "Vite", "Supabase"],
    description: [
      "A Markdown editor in the browser — nothing to install, just write. Built as a small, focused tool for notes.",
      "The repository is private; the live site is public.",
    ],
    links: [{ label: "zettel.jsz1.me", href: "https://zettel.jsz1.me" }],
  },
  {
    id: "szarkweb",
    name: "SzarkWeb / SZP",
    group: "projects",
    year: "2026",
    tagline: "A minimalist desktop browser for SZP, a text-based web protocol of my own design.",
    stack: ["Python", "Protocol design", "Desktop"],
    description: [
      "SZP is a small text-based protocol in the spirit of HTTP, designed from scratch; SzarkWeb is its multi-tab desktop client.",
      "An exercise in understanding the web by rebuilding a minimal version of it. Version 0.2.0.",
    ],
    links: [{ label: "Repository", href: "https://github.com/Sharkofwitch/SzarkWeb" }],
  },
  {
    id: "dailybrief",
    name: "DailyBrief",
    group: "projects",
    year: "2025",
    tagline: "Morning news aggregator: scrape, store, present.",
    stack: ["TypeScript", "Scraping", "Vercel"],
    description: [
      "Collects headlines from news sources, stores them, and presents them as filterable cards with category filtering and infinite scroll.",
      "A complete product loop from data collection to presentation, deployed on Vercel.",
    ],
    links: [{ label: "Repository", href: "https://github.com/Sharkofwitch/DailyBrief" }],
  },
  {
    id: "synapz",
    name: "Synapz",
    group: "projects",
    year: "2025",
    tagline: "Peer-to-peer chat in Java: chatrooms, presence, sockets.",
    stack: ["Java", "Sockets", "Multithreading", "Swing"],
    description: [
      "Client–server chat application with chatrooms, presence status (online, busy, offline) and real-time message broadcasting.",
      "Built with Java socket programming and multithreading; encryption was planned as the next step.",
    ],
    links: [{ label: "Repository", href: "https://github.com/Sharkofwitch/Synapz" }],
  },
  {
    id: "macfolio",
    name: "MacFolio (this site)",
    group: "projects",
    year: "2025 — today",
    tagline: "A macOS-style desktop in the browser — you are looking at it.",
    stack: ["React", "Vite", "Tailwind CSS", "GSAP", "Zustand"],
    description: [
      "This website: a macOS desktop with draggable windows, a magnifying dock, a Finder for projects, and an iOS-style home screen on phones.",
      "Built with React, GSAP for window/dock animation, and Zustand for window state. Content is data-driven from a single constants file.",
    ],
    links: [{ label: "Repository", href: "https://github.com/Sharkofwitch/MacFolio" }],
  },
  {
    id: "piano-game",
    name: "Piano Game",
    group: "playground",
    year: "2025",
    tagline: "Three-lane Piano Tiles clone in plain HTML, CSS and JavaScript.",
    stack: ["HTML", "CSS", "JavaScript"],
    description: [
      "A small, finished Piano Tiles clone: three lanes, A/S/D/F keys, score tracking and music. No framework, no build step.",
    ],
    links: [{ label: "Repository", href: "https://github.com/Sharkofwitch/Piano-Game" }],
  },
  {
    id: "german-history",
    name: "German History Learning",
    group: "playground",
    year: "2025",
    tagline: "Interactive history lessons and quizzes with progress tracking.",
    stack: ["React", "TypeScript"],
    description: [
      "Interactive German-history lessons and quizzes with progress tracking — a side project from my history advanced course and tutoring work.",
    ],
    links: [{ label: "Repository", href: "https://github.com/Sharkofwitch/german-history-learning" }],
  },
];

const resumeEntries = [
  {
    period: "Oct 2025 — today",
    title: "Working Student, Software Development (ConfigurationDesk)",
    org: "dSPACE GmbH, Paderborn",
    points: [
      "Feature development in an agile Scrum team",
      "Test-environment setup; automation with Python, PowerShell and YAML",
      "MATLAB/Simulink integration in model-based development workflows",
    ],
  },
  {
    period: "Oct 2025 — Sep 2028 (expected)",
    title: "B.Sc. Computer Science",
    org: "University of Paderborn",
    points: [
      "Focus: theoretical computer science, formal methods and logic, quantum computing",
      "Scholar of the Studienstiftung des deutschen Volkes since October 2025",
    ],
  },
  {
    period: "June 2024",
    title: "Software Development Intern",
    org: "dSPACE GmbH, Paderborn",
    points: ["Model-based development and real-time systems with MATLAB/Simulink, TargetLink and C#/.NET"],
  },
  {
    period: "2022 — today",
    title: "Mathematics and Computer Science Tutor",
    org: "Freelance",
    points: ["Secondary-school tuition: calculus, linear algebra, formal logic, algorithms, Java"],
  },
  {
    period: "2023 — today",
    title: "Lifeguard and Swimming Coach",
    org: "DLRG, Paderborn",
    points: ["Pool supervision and swimming courses for children and adults; first aid / BLS"],
  },
  {
    period: "2017 — 2025",
    title: "Abitur, grade 1.2",
    org: "Goerdeler-Gymnasium, Paderborn",
    points: ["Advanced courses in English and history; profiles in mathematics and computer science"],
  },
];

// --- Finder locations, generated from the project list above ---

const projectFolder = (project) => ({
  id: project.id,
  name: project.name,
  icon: "/images/folder.png",
  kind: "folder",
  project,
  children: [
    {
      id: `${project.id}-txt`,
      name: `${project.name}.txt`,
      icon: "/images/txt.png",
      kind: "file",
      fileType: "txt",
      subtitle: project.tagline,
      description: [
        ...project.description,
        `Stack: ${project.stack.join(" · ")}`,
        `Period: ${project.year}`,
      ],
    },
    ...project.links.map((link, i) => ({
      id: `${project.id}-link-${i}`,
      name: link.label,
      icon: "/images/safari.png",
      kind: "file",
      fileType: "url",
      href: link.href,
    })),
    ...(project.image
      ? [{
          id: `${project.id}-img`,
          name: `${project.id}.png`,
          icon: "/images/image.png",
          kind: "file",
          fileType: "img",
          imageUrl: project.image,
        }]
      : []),
  ],
});

const WORK_LOCATION = {
  id: "work",
  type: "work",
  name: "Projects",
  icon: "/icons/work.svg",
  kind: "folder",
  children: projects.filter((p) => p.group !== "playground").map(projectFolder),
};

const PLAYGROUND_LOCATION = {
  id: "playground",
  type: "playground",
  name: "Playground",
  icon: "/icons/gicon4.svg",
  kind: "folder",
  children: projects.filter((p) => p.group === "playground").map(projectFolder),
};

const ABOUT_LOCATION = {
  id: "about",
  type: "about",
  name: "About me",
  icon: "/icons/info.svg",
  kind: "folder",
  children: [
    {
      id: "about-txt",
      name: "about-me.txt",
      icon: "/images/txt.png",
      kind: "file",
      fileType: "txt",
      subtitle: profile.role,
      image: "/images/jakob-3.jpg",
      description: profile.summary,
    },
    {
      id: "about-zettelkasten",
      name: "zettelkasten.txt",
      icon: "/images/txt.png",
      kind: "file",
      fileType: "txt",
      subtitle: "How I study",
      description: [
        "A private Obsidian vault of roughly 300 atomic notes on computer science and mathematics, linked as a Zettelkasten and synced through Git.",
        "Markdown with LaTeX math is the curated layer; Typst projects are the output layer for cheat sheets and documents. The vault itself stays private — this note describes the system, not its contents.",
      ],
    },
    { id: "about-photo-1", name: "jakob.jpg", icon: "/images/image.png", kind: "file", fileType: "img", imageUrl: "/images/jakob.jpg" },
    { id: "about-photo-2", name: "jakob-2.jpg", icon: "/images/image.png", kind: "file", fileType: "img", imageUrl: "/images/jakob-2.jpg" },
    { id: "about-photo-3", name: "jakob-3.jpg", icon: "/images/image.png", kind: "file", fileType: "img", imageUrl: "/images/jakob-3.jpg" },
  ],
};

const RESUME_LOCATION = {
  id: "resume",
  type: "resume",
  name: "Resume",
  icon: "/icons/file.svg",
  kind: "folder",
  children: [
    { id: "resume-pdf", name: "Resume.pdf", icon: "/images/pdf.png", kind: "file", fileType: "pdf" },
  ],
};

const TRASH_LOCATION = {
  id: "trash",
  type: "trash",
  name: "Archive",
  icon: "/icons/trash.svg",
  kind: "folder",
  children: [
    {
      id: "archive-note",
      name: "readme.txt",
      icon: "/images/txt.png",
      kind: "file",
      fileType: "txt",
      subtitle: "Earlier versions",
      description: [
        "This folder keeps two images from earlier iterations of this site. Everything current lives under Projects and About me.",
      ],
    },
    { id: "trash-1", name: "archive-1.png", icon: "/images/image.png", kind: "file", fileType: "img", imageUrl: "/images/trash-1.png" },
    { id: "trash-2", name: "archive-2.png", icon: "/images/image.png", kind: "file", fileType: "img", imageUrl: "/images/trash-2.png" },
  ],
};

const locations = {
  work: WORK_LOCATION,
  playground: PLAYGROUND_LOCATION,
  about: ABOUT_LOCATION,
  resume: RESUME_LOCATION,
  trash: TRASH_LOCATION,
};

const INITIAL_Z_INDEX = 1000;

const WINDOW_CONFIG = {
  finder: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  contact: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  resume: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  safari: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  photos: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  terminal: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  txtfile: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  imgfile: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
};

export {
  profile,
  navLinks,
  navIcons,
  dockApps,
  webApps,
  blogPosts,
  techStack,
  socials,
  photosLinks,
  gallery,
  projects,
  resumeEntries,
  locations,
  INITIAL_Z_INDEX,
  WINDOW_CONFIG,
};
