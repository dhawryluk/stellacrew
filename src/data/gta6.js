// All content for the /gta6 hub lives here so the page component stays layout-only.
// To add a guide, drop an entry into the right GUIDE_SECTIONS group.
// spoiler: true hides the card while "Hide spoilers" is on.

export const DISCORD_URL = "https://discord.gg/cTCmRcp";

// YouTube Shorts video IDs. The "Latest Clips" section stays hidden while empty.
export const SHORTS = [];

export const LAST_UPDATED = "Dec 13, 2026";

export const AT_A_GLANCE = [
  {
    label: "Latest patch",
    value: "DEC 8, 2026",
    note: "PS5 01.003.001 / Xbox 1.0.3.1. Mission fixes and autosave fixes",
  },
  {
    label: "Platforms",
    value: "PS5 / XBOX SERIES X|S",
    note: "Released Nov 19, 2026",
  },
  {
    label: "PC version",
    value: "NOT ANNOUNCED",
    note: "Rockstar hasn't given a PC date",
  },
  {
    label: "GTA VI Online",
    value: "NOT ANNOUNCED",
    note: "No official date. Reports point to 2027",
  },
];

export const NAV = [
  { id: "tools", label: "Our Tools" },
  { id: "maps", label: "Maps" },
  { id: "guides", label: "Guides" },
  { id: "patches", label: "Patch Notes" },
  { id: "news", label: "News" },
  { id: "faq", label: "FAQ" },
  { id: "community", label: "Community" },
];

export const TOOLS = [
  {
    title: "Chapter Checklist",
    desc: "What you lose, what closes and what to finish before each chapter ends. Tick things off and your progress is saved.",
    to: "/gta6/checklist",
    badge: "New",
  },
];

// Interactive maps, best first
export const MAPS = [
  {
    title: "myGTA Interactive Map",
    desc: "Player-built map of Leonida with community-reported finds.",
    href: "https://mygta.gg/map/",
    source: "myGTA",
  },
  {
    title: "GTABase Map + Progress Tracker",
    desc: "Interactive map that also tracks what you've already found.",
    href: "https://www.gtabase.com/gta-6/map/",
    source: "GTABase",
  },
  {
    title: "GTA Boss Map",
    desc: "4,000+ pins: robberies, activities, vehicles, Ammu-Nation, clothing and food.",
    href: "https://www.gtaboss.gg/gta-6/map",
    source: "GTA Boss",
  },
  {
    title: "Conquest Capped Map",
    desc: "Unique weapons, safes and door codes, legendary animals, stat boosts and easter eggs.",
    href: "https://conquestcapped.com/guides/gta-6/interactive-map/",
    source: "Conquest Capped",
  },
  {
    title: "Collectible Cards Map",
    desc: "Card pickups set by set, with directions and pins.",
    href: "https://finalboss.io/game/gta-6/map/collectible-cards",
    source: "Final Boss",
  },
];

export const REGIONS = [
  { name: "Vice City", slug: "vice-city" },
  { name: "Leonida Keys", slug: "leonida-keys" },
  { name: "Grassrivers", slug: "grassrivers" },
  { name: "Port Gellhorn", slug: "port-gellhorn" },
  { name: "Ambrosia", slug: "ambrosia" },
  { name: "Mount Kalaga National Park", slug: "mount-kalaga-national-park" },
];

export const GUIDE_SECTIONS = [
  {
    id: "getting-started",
    title: "Getting Started",
    blurb: "How the game's systems work. No story spoilers.",
    items: [
      {
        title: "Game Mechanics",
        desc: "Wanted levels, robberies, safehouses, the phone and other systems.",
        href: "https://mygta.gg/mechanics/",
        source: "myGTA",
      },
      {
        title: "Beginner Guides Hub",
        desc: "Fast travel, switching between Jason and Lucia and other basics.",
        href: "https://www.videogameschronicle.com/guide/grand-theft-auto-6-complete-walkthrough-hub/",
        source: "VGC",
      },
      {
        title: "Cheat Codes",
        desc: "Every cheat and how to enter it. Cheats turn off trophies for that session.",
        href: "https://mygta.gg/cheats/",
        source: "myGTA",
      },
    ],
  },
  {
    id: "story",
    title: "Story & Missions",
    blurb: "Mission lists and walkthroughs. These name missions and story events.",
    items: [
      {
        title: "Story Missions List",
        desc: "Every main mission, chapter by chapter, with walkthroughs.",
        href: "https://www.gtabase.com/missions/gta-6/",
        source: "GTABase",
        spoiler: true,
      },
      {
        title: "All Missions in Order",
        desc: "Mission order plus optional and missable tasks, flagged.",
        href: "https://metaforge.app/gta-6/gta-6-walkthrough-all-missions",
        source: "MetaForge",
        spoiler: true,
      },
      {
        title: "Chapter Walkthroughs",
        desc: "A walkthrough for each of the five chapters.",
        href: "https://www.keengamer.com/articles/guides/gta-6-walkthrough-all-chapters-and-story-missions-in-order/",
        source: "KeenGamer",
        spoiler: true,
      },
      {
        title: "Story and Characters",
        desc: "Characters and plot. Read after you've played.",
        href: "https://mygta.gg/story/",
        source: "myGTA",
        spoiler: true,
      },
    ],
  },
  {
    id: "completion",
    title: "Collectibles & 100%",
    blurb: "Everything you need for 100% completion.",
    items: [
      {
        title: "100% Completion Checklist",
        desc: "Interactive checklist. Many tasks only need partial completion.",
        href: "https://gtabase.com/articles/gta-6/gta-6-100-completion-guide-interactive-checklist",
        source: "GTABase",
      },
      {
        title: "All Collectibles",
        desc: "Every collection, plus how to use WAiNK and the metal detector.",
        href: "https://conquestcapped.com/guides/gta-6/collectibles/",
        source: "Conquest Capped",
      },
      {
        title: "Collectible Sets",
        desc: "Each set, including Kenton's Treasures and the meditation spots.",
        href: "https://www.gtaboss.gg/gta-6/collectibles",
        source: "GTA Boss",
      },
    ],
  },
  {
    id: "trophies",
    title: "Trophies & Achievements",
    blurb: "55 trophies, all single player. 1,000 Gamerscore on Xbox.",
    items: [
      {
        title: "Trophy Guide & Roadmap",
        desc: "Platinum roadmap. Rated 4/10, about 200 hours.",
        href: "https://www.powerpyx.com/gta-6-grand-theft-auto-vi-trophy-guide-roadmap/",
        source: "PowerPyx",
      },
      {
        title: "Achievements & Trophies List",
        desc: "Every requirement, including the hidden ones.",
        href: "https://www.gtabase.com/articles/gta-6/gta-6-achievements-trophies-list-ps5-xbox-series",
        source: "GTABase",
      },
      {
        title: "Trophy List with Tips",
        desc: "A tip for each trophy and which ones to do with your partner.",
        href: "https://alcasthq.com/gta-6-trophy-list/",
        source: "AlcastHQ",
      },
    ],
  },
  {
    id: "database",
    title: "Database",
    blurb: "Look something up fast.",
    items: [
      {
        title: "Vehicles",
        desc: "Confirmed cars, bikes, boats and aircraft.",
        href: "https://mygta.gg/vehicles/",
        source: "myGTA",
      },
      {
        title: "Weapons",
        desc: "Every weapon in one searchable list.",
        href: "https://mygta.gg/weapons/",
        source: "myGTA",
      },
      {
        title: "World",
        desc: "Regions, businesses, wildlife, music and radio.",
        href: "https://mygta.gg/world/",
        source: "myGTA",
      },
      {
        title: "GTA Wiki",
        desc: "Community-written encyclopedia for GTA VI.",
        href: "https://gta.fandom.com/wiki/Grand_Theft_Auto_VI",
        source: "Fandom",
      },
    ],
  },
];

// Title updates, newest first. All notes live on one Rockstar Support article.
export const PATCH_NOTES_URL =
  "https://support.rockstargames.com/articles/2Xfk96a8GyQSMKFrogTzNL/gtavi-title-update-930-087-001-notes-ps5-xbox-series-x-or-s";

export const PATCHES = [
  {
    date: "Dec 8, 2026",
    version: "PS5 01.003.001 / Xbox 1.0.3.1",
    highlights: [
      "Fixes for missions that wouldn't progress, including Power Play and The Cartel Heist",
      "Better autosaving",
      "Wanted levels now apply correctly. Fixes for invisible player models and getting stuck in Joey's Mod Shop",
    ],
  },
  {
    date: "Nov 30, 2026",
    version: "PS5 01.003.000 / Xbox 1.0.3.0",
    highlights: [
      "Fixes for progression blockers in every chapter",
      "Weather no longer gets stuck, and time of day progresses again in Chapter 2",
      "Fixes for crashes, black screens, audio desync and partner behavior",
    ],
  },
  {
    date: "Nov 23, 2026",
    version: "First post-launch patch",
    highlights: [
      "Fixes for crashes",
      "Weather changes again",
      "Autosave fixes",
    ],
  },
];

// Official news from Rockstar Newswire, newest first
export const NEWS = [
  {
    title: "Pre-Load Grand Theft Auto VI Now",
    date: "Nov 10, 2026",
    href: "https://www.rockstargames.com/newswire/article/89834o94713o21/pre-load-grand-theft-auto-vi-now",
  },
  {
    title: "Grand Theft Auto VI: The Festival",
    date: "Nov 9, 2026",
    href: "https://www.rockstargames.com/newswire/article/o39o87a435a25a/grand-theft-auto-vi-the-festival",
  },
  {
    title: "Explore the Grand Theft Auto VI Launch Gallery",
    date: "Nov 5, 2026",
    href: "https://www.rockstargames.com/newswire/article/39ak81277255o9/explore-the-grand-theft-auto-vi-launch-gallery",
  },
  {
    title: "Grand Theft Auto VI: Original Score by Justice",
    date: "Oct 29, 2026",
    href: "https://www.rockstargames.com/newswire/article/39ak8a12395591/grand-theft-auto-vi-original-score-by-justice",
  },
  {
    title: "Watch the Grand Theft Auto VI Launch Trailer",
    date: "Oct 15, 2026",
    href: "https://www.rockstargames.com/newswire/article/517572321a549a/watch-the-grand-theft-auto-vi-launch-trailer",
  },
  {
    title: "The Music of Grand Theft Auto VI: In-Game Radio Stations",
    date: "Oct 8, 2026",
    href: "https://www.rockstargames.com/newswire/article/o3982oa93a23k4/the-music-of-grand-theft-auto-vi-in-game-radio-stations",
  },
];

export const PRESS = [
  {
    title: "The inside story of Grand Theft Auto VI",
    source: "The Guardian",
    date: "Nov 15, 2026",
    href: "https://www.theguardian.com/games/ng-interactive/2026/nov/15/grand-theft-auto-vi-inside-rockstar-games",
  },
  {
    title: "Grand Theft Auto VI features tropical storms and hurricanes",
    source: "Game Informer",
    date: "Sep 29, 2026",
    href: "https://gameinformer.com/exclusive/2026/09/29/exclusive-grand-theft-auto-vi-features-tropical-storms-and-hurricanes",
  },
  {
    title: "Grand Theft Auto VI includes over 170 animal species",
    source: "Game Informer",
    date: "Sep 29, 2026",
    href: "https://gameinformer.com/exclusive/2026/09/29/exclusive-grand-theft-auto-vi-includes-over-170-animal-species",
  },
];

export const FAQ = [
  {
    q: "Is there a GTA VI Online?",
    a: "Not yet. Rockstar hasn't announced a release date for a GTA VI multiplayer mode. Reports from December 2026 say it's still in development and won't arrive before summer 2027 at the earliest. GTA Online for GTA V is still being updated.",
  },
  {
    q: "Is GTA VI coming to PC?",
    a: "Rockstar hasn't announced a PC version or a date. For now the game is only on PS5 and Xbox Series X|S.",
  },
  {
    q: "Can I replay missions or get gold medals?",
    a: "No. GTA VI drops mission gold medals, and there's no mission replay. Check the Chapter Checklist before you finish each chapter.",
  },
  {
    q: "Do cheats disable trophies?",
    a: "Yes. Using a cheat turns off trophies and achievements for that session. Leave cheats off if you're going for the Platinum.",
  },
  {
    q: "Is anything missable?",
    a: "Very little. Trophy guides list one trophy as possibly missable: Positive Mental Attitude, for meditating at every spot. The 100% checklist opens after the story ends, and its tasks can still be done in free roam.",
  },
  {
    q: "A mission won't start or progress. What do I do?",
    a: "Install the latest title update first, because most of the post-launch patches fix progression bugs. If you're still stuck, load an earlier save or restart the game. Rockstar says a restart fixes the Catering Truck mission showing up twice.",
  },
];

export const COMMUNITY = [
  {
    title: "Stella Crew Discord",
    desc: "Our guides and tools first, plus crew chat.",
    href: DISCORD_URL,
  },
  {
    title: "r/GTA6",
    desc: "The main GTA VI subreddit for discoveries, clips and help threads.",
    href: "https://www.reddit.com/r/GTA6/",
  },
];

export const OFFICIAL = [
  {
    title: "R* Newswire",
    desc: "Official announcements, trailers and screenshots.",
    href: "https://www.rockstargames.com/newswire",
  },
  {
    title: "Rockstar Games: GTA VI",
    desc: "Official GTA VI hub, editions and platform details.",
    href: "https://www.rockstargames.com/VI",
  },
  {
    title: "Rockstar Support: Patch Notes",
    desc: "Full title update notes for GTA VI.",
    href: PATCH_NOTES_URL,
  },
];
