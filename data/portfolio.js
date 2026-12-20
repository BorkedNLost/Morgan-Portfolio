/* ==========================================================================
   Portfolio Data — Morgan's Portfolio
   ========================================================================== */

window.PORTFOLIO_DATA = {
  profile: {
    pageTitle: "Morgan's Portfolio",
    brand: "Morgan's Portfolio",
    mark: "",
    headline: "Morgan's Portfolio",
    bio: "Content development, 3D modeling, and game wikis for Roblox.",
    galleryHeading: "Work",
    creditName: "Morgan",
    wikisHeading: "Game wikis",
    wikisSubtitle: "Built with Lua, JavaScript, CSS, and HTML. Click any wiki to open it.",
    projectsHeading: "Game credits",
    projectsSubtitle: "Content development, testing, and game moderation.",
    projectsProfileLabel: "My Roblox profile",
    projectsProfileUrl: "#",
    projectsNote: "Lifetime visits & all-time peak CCU via Roblox / Rolimon's"
  },

  categories: [
    { id: "all", label: "All" },
    { id: "game-ready", label: "Game ready assets" },
    { id: "first-model", label: "First model" },
    { id: "progress", label: "Progress" }
  ],

  /* Top 3 wide hero paired cards */
  heroAnchors: ["furnaceblade", "rift-halo", "relay01"],
  heroStrip: [],

  /* Each entry shows shaded + wireframe side by side */
  items: [
    {
      id: "furnaceblade",
      category: "game-ready",
      categoryLabel: "Game ready assets",
      wellBg: "#3f3f3f",
      shaded: "media/models/furnaceblade-shaded.webp",
      wireframe: "media/models/furnaceblade-wire.webp"
    },
    {
      id: "rift-halo",
      category: "game-ready",
      categoryLabel: "Game ready assets",
      wellBg: "#3f3f3f",
      shaded: "media/models/rift-halo-shaded.webp",
      wireframe: "media/models/rift-halo-wire.webp"
    },
    {
      id: "relay01",
      category: "game-ready",
      categoryLabel: "Game ready assets",
      wellBg: "#3f3f3f",
      shaded: "media/models/relay01-shaded.webp",
      wireframe: "media/models/relay01-wire.webp"
    },
    {
      id: "cleaver",
      category: "game-ready",
      categoryLabel: "Game ready assets",
      wellBg: "#3f3f3f",
      shaded: "media/models/cleaver-shaded.webp",
      wireframe: "media/models/cleaver-wire.webp"
    },
    {
      id: "corecaster",
      category: "game-ready",
      categoryLabel: "Game ready assets",
      wellBg: "#3f3f3f",
      shaded: "media/models/corecaster-shaded.webp",
      wireframe: "media/models/corecaster-wire.webp"
    },
    {
      id: "chainfang",
      category: "game-ready",
      categoryLabel: "Game ready assets",
      wellBg: "#3f3f3f",
      shaded: "media/models/chainfang-shaded.webp",
      wireframe: "media/models/chainfang-wire.webp"
    },
    {
      id: "maul",
      category: "game-ready",
      categoryLabel: "Game ready assets",
      wellBg: "#3f3f3f",
      shaded: "media/models/maul-shaded.webp",
      wireframe: "media/models/maul-wire.webp"
    },
    {
      id: "first-sword",
      category: "first-model",
      categoryLabel: "First model",
      wellBg: "#36495a",
      shaded: "media/models/sword-first-shaded.webp",
      wireframe: "media/models/sword-first-wireframe.webp"
    },
    {
      id: "progress-sniper",
      category: "progress",
      categoryLabel: "Progress",
      wide: true,
      wellBg: "#3f3f3f",
      shaded: "media/models/sniper-prog-shaded.webp",
      wireframe: "media/models/sniper-prog-wireframe.webp"
    }
  ],

  /* Dedicated Game Wikis section — clicking any card opens the live wiki in a new tab */
  wikis: [
    {
      title: "Anime Last Stand Wiki (Fandom)",
      url: "https://alsroblox.fandom.com/wiki/Anime_Last_Stand_Wiki",
      image: "media/wiki/wiki-als-fandom.webp",
      wide: true
    },
    {
      title: "Anime Last Stand Wiki (Miraheze)",
      url: "https://animelaststand.miraheze.org/wiki/Main_Page",
      image: "media/wiki/wiki-als-miraheze.webp",
      wide: false
    },
    {
      title: "Anime Rangers X Official Wiki (Fandom)",
      url: "https://anime-rangers-x-official.fandom.com/wiki/Cosmic_Dreamer_(Boundless)",
      image: "media/wiki/wiki-arx-cosmic.webp",
      wide: false
    }
  ],

  /* Verified Roblox Game Credits */
  projects: [
    {
      role: "Content Developer",
      status: "Current",
      title: "Anime Rangers X",
      studio: "[B:S] ARX Team",
      primaryLabel: "Visits",
      primaryValue: "761,031,577+",
      secondaryLabel: "Peak CCU",
      secondaryValue: "119,341",
      links: [
        { label: "Roblox", url: "https://www.roblox.com/games/111446873000464" },
        { label: "Rolimon's CCU source", url: "https://www.rolimons.com/game/111446873000464" }
      ]
    },
    {
      role: "Game Moderator",
      status: "Current",
      title: "Pet Simulator 99!",
      studio: "BIG Games",
      primaryLabel: "Visits",
      primaryValue: "2.8B+",
      secondaryLabel: "Peak CCU",
      secondaryValue: "732,936",
      links: [
        { label: "Roblox", url: "https://www.roblox.com/games/8737899170" },
        { label: "Rolimon's CCU source", url: "https://www.rolimons.com/game/8737899170" }
      ]
    },
    {
      role: "Content Developer & Tester",
      status: "Former",
      title: "Anime Last Stand",
      studio: "[B:S] ALS Team",
      primaryLabel: "Visits",
      primaryValue: "1,081,716,885+",
      secondaryLabel: "Peak CCU",
      secondaryValue: "157,103",
      links: [
        { label: "Roblox", url: "https://www.roblox.com/games/12805730335" },
        { label: "Rolimon's CCU source", url: "https://www.rolimons.com/game/12805730335" }
      ]
    }
  ],

  /* Strengths */
  offers: [
    {
      wide: true,
      title: "Content Development",
      bullets: [
        "Plan updates and events",
        "Pitch forward plans",
        "Balancing the economy, items, combat",
        "Manage monetization",
        "Work closely with the community for better games"
      ]
    },
    {
      wide: false,
      title: "3D Modeler",
      bullets: [
        "Optimizing topology & game-ready polycounts",
        "Hard-surface modeling & clean UV layouts",
        "Engine-ready GLB/FBX exports & wireframe checks"
      ]
    },
    {
      wide: false,
      title: "Game Wiki Developer",
      bullets: [
        "Worked with Lua, JavaScript, CSS, and HTML",
        "Built templates, infoboxes, and responsive layouts",
        "Anime Rangers X Official Wiki & Anime Last Stand (Miraheze & Fandom)"
      ]
    }
  ]
};
