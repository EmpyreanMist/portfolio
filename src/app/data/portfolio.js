export const featuredProjects = [
  {
    number: "01",
    title: "Mesh to Form",
    type: {
      en: "3D printing workflow",
      sv: "Från 3D-modell till färgval",
    },
    description: {
      en: "I built a 3D viewer to compare filaments on a local model. I sign in to manage my stock and share a temporary preview so a customer can approve a color I have on hand.",
      sv: "Jag byggde en 3D-visare för att jämföra filament på en lokal modell. Jag loggar in för att sköta lagret och dela en tillfällig förhandsvisning där kunden kan godkänna en färg jag har hemma.",
    },
    image: "/images/projects/mesh-to-form.png",
    showFullImage: true,
    alt: {
      en: "Mesh to Form with a mint green trefoil model and color controls",
      sv: "Mesh to Form med en mintgrön treklöverknut och färgval",
    },
    tech: ["TypeScript", "React", "WebGL", "Web Workers", "Supabase"],
    code: "https://github.com/EmpyreanMist/mesh-to-form-showcase",
    demo: "https://mesh.fryksten.dev/demo",
    live: "https://mesh.fryksten.dev/",
    accent: "#6df9ce",
  },
  {
    number: "02",
    title: "Fishing Diary",
    type: {
      en: "Collaborative mobile application",
      sv: "Mobilapplikation i team",
    },
    description: {
      en: "A team built React Native and Expo app for logging trips and catches, adding photos and viewing fishing spots on a map, with Supabase as the backend.",
      sv: "En app byggd i team med React Native och Expo för att logga fisketurer och fångster, lägga till bilder och se fiskeplatser på en karta, med Supabase som backend.",
    },
    image: "/images/projects/fishing-diary.png",
    alt: {
      en: "Fishing Diary mobile app screens",
      sv: "Skärmar från mobilappen Fishing Diary",
    },
    tech: ["React Native", "Expo", "Supabase"],
    code: "https://github.com/EmpyreanMist/Fishing-Diary",
    accent: "#a8e1df",
  },
  {
    number: "03",
    title: "AntFarm AI",
    type: {
      en: "Local AI simulation platform",
      sv: "Lokal plattform för AI-simulering",
    },
    description: {
      en: "A local-first platform for reproducible simulations with autonomous AI agents, deterministic runs, an event history and a Next.js control panel.",
      sv: "En lokal plattform för reproducerbara simuleringar med autonoma AI-agenter, deterministiska körningar, händelsehistorik och en kontrollpanel i Next.js.",
    },
    image: "/images/projects/antfarm.svg",
    alt: {
      en: "AntFarm AI project illustration",
      sv: "Projektillustration för AntFarm AI",
    },
    tech: ["Python", "SQLite", "Next.js"],
    code: "https://github.com/EmpyreanMist/ai-antfarm",
    accent: "#dfc68a",
  },
  {
    number: "04",
    title: "Dashlash",
    type: {
      en: "Single-player action RPG prototype",
      sv: "Prototyp för ett actionrollspel",
    },
    description: {
      en: "A Unity action RPG prototype called PHASEBREAK, with third-person combat, quests, equipment, talents and a playable starter zone.",
      sv: "En spelbar prototyp av actionrollspelet PHASEBREAK i Unity med tredjepersonsstrider, uppdrag, utrustning, talanger och en startzon.",
    },
    image: "/images/projects/dashlash.svg",
    alt: {
      en: "Dashlash PHASEBREAK project illustration",
      sv: "Projektillustration för Dashlash PHASEBREAK",
    },
    tech: ["Unity", "C#", "Game systems"],
    code: "https://github.com/EmpyreanMist/Dashlash",
    accent: "#d2a6a8",
  },
  {
    number: "05",
    title: "Zipp",
    type: {
      en: "Collaborative platform · Java / Web",
      sv: "Samarbetsprojekt · Java / webb",
    },
    description: {
      en: "A location reporting platform built by a team. My work focused on identity, authorization and passwordless sign-in with OAuth2 and WebAuthn passkeys.",
      sv: "En plattform för platsrapportering byggd i team. Mitt arbete fokuserade på identitet, behörighet och lösenordslös inloggning med OAuth2 och WebAuthn-passkeys.",
    },
    image: "/images/projects/zipp.png",
    alt: {
      en: "Zipp location reporting interface",
      sv: "Zipps gränssnitt för platsrapportering",
    },
    tech: ["Java", "OAuth2", "WebAuthn"],
    code: "https://github.com/fungover/zipp",
    accent: "#9bc4ff",
  },
];

export const otherProjects = [
  {
    title: "Kino",
    category: { en: "Collaborative fullstack project", sv: "Fullstackprojekt i team" },
    code: "https://github.com/EmpyreanMist/fullstack-kino",
    live: "https://fullstack-kino.vercel.app/",
  },
  {
    title: "Electricity CLI",
    category: { en: "Java utility", sv: "Javaverktyg" },
    code: "https://github.com/EmpyreanMist/electricity-price-cli",
  },
  {
    title: "Wordle",
    category: { en: "Fullstack game", sv: "Fullstackspel" },
    code: "https://github.com/EmpyreanMist/retro-wordle?tab=readme-ov-file",
  },
  {
    title: "Dungeon Crawler",
    category: { en: "Java / procedural game", sv: "Java / proceduralt spel" },
    code: "https://github.com/fungover/exercise2025/pull/41",
  },
  {
    title: "Hacker Escape Rooms",
    category: { en: "Collaborative web project", sv: "Webbprojekt i team" },
    code: "https://github.com/EmpyreanMist/Hacker-Escape-Room-sass",
    live: "https://empyreanmist.github.io/Hacker-Escape-Room-sass/",
  },
  {
    title: "Todo List",
    category: {
      en: "Frontend study project",
      sv: "Övningsprojekt inom frontend",
    },
    code: "https://github.com/EmpyreanMist/Todo-list",
    live: "https://empyreanmist.github.io/Todo-list/",
  },
];

export const experience = [
  {
    date: { en: "CURRENT", sv: "PÅGÅENDE" },
    role: {
      en: "IT Specialist & System Developer",
      sv: "IT-specialist och systemutvecklare",
    },
    place: { en: "Swedish Customs (Tullverket)", sv: "Tullverket" },
    description: {
      en: "Working in the IT department of Swedish Customs.",
      sv: "Arbetar på Tullverkets IT-avdelning.",
    },
  },
  {
    date: { en: "FEB — MAY 2026", sv: "FEB — MAJ 2026" },
    role: {
      en: "Software Developer Intern",
      sv: "Praktikant inom systemutveckling",
    },
    place: "Metria",
    description: {
      en: "Worked with geospatial systems and logging pipelines in a professional development team.",
      sv: "Arbetade med geospatiala system och loggningsflöden i ett utvecklingsteam.",
    },
    link: "https://www.metria.se/",
  },
  {
    date: "NOV 2025",
    role: {
      en: "Fullstack Developer / Consultant",
      sv: "Fullstackutvecklare / konsult",
    },
    place: "Akutduon",
    description: {
      en: "Designed and launched a responsive website for a CPR education company, including deployment and domain setup.",
      sv: "Designade och lanserade en responsiv webbplats för ett företag inom HLR-utbildning, inklusive driftsättning och domänkonfiguration.",
    },
  },
  {
    date: { en: "OCT 2025", sv: "OKT 2025" },
    role: { en: "Web Developer · Freelance", sv: "Webbutvecklare · Frilans" },
    place: "Kylkonsulten i Norr AB",
    description: {
      en: "Built and deployed a company website with Next.js, Tailwind and Sanity CMS.",
      sv: "Byggde och driftsatte en företagswebbplats med Next.js, Tailwind och Sanity CMS.",
    },
    link: "https://www.kylkonsulten.se/",
    code: "https://github.com/EmpyreanMist/kylkonsulten",
  },
  {
    date: "JUL 2025",
    role: { en: "Web Developer · Freelance", sv: "Webbutvecklare · Frilans" },
    place: "BRT Höjd AB",
    description: {
      en: "Delivered a responsive production website for a client using Next.js and React Bootstrap.",
      sv: "Levererade en responsiv webbplats för en kund med Next.js och React Bootstrap.",
    },
    link: "https://www.brthojd.se/",
    code: "https://github.com/EmpyreanMist/brt-hojd-ab",
  },
];

export const contact = {
  email: "christianfryksten1@gmail.com",
  github: "https://github.com/EmpyreanMist",
  linkedin: "https://www.linkedin.com/in/christian-fryksten",
  cvEnglish: "/ChristianFrykstenCV-ENG.pdf",
  cvSwedish: "/christian-fryksten-cv-swe.pdf",
};
