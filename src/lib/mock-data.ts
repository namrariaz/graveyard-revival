export type Category = "Tech" | "Business" | "Education" | "Social Impact" | "Healthcare";

export type CauseOfDeath =
  | "No Time"
  | "No Money"
  | "Lost Interest"
  | "Team Conflict"
  | "Graduation"
  | "Skill Gap"
  | "Market Fit";

export type Idea = {
  id: string;
  title: string;
  description: string;
  creatorNotes?: string;
  category: Category;
  cause: CauseOfDeath;
  progress: number; // 0-100
  potential: number; // 0-10
  tags: string[];
  buriedAt: string; // ISO
  adopted: boolean;
  adoptedBy?: string;
  author: string;
};

export type Revival = {
  id: string;
  ideaTitle: string;
  reviver: string;
  revivedYear: number;
  buriedYear: number;
  quote: string;
  currentImpact: string;
  formerStatus: string;
};

export const seedIdeas: Idea[] = [
  {
    id: "seed-1",
    title: "Campus Ride Sharing",
    description:
      "A hyper-local transport network for university students. Verified IDs, shared gas costs, and safe-route mapping for late-night returns.",
    creatorNotes:
      "UI was 90% done in Figma. Backend stack picked (Node + Postgres). Two pilot campuses interested.",
    category: "Social Impact",
    cause: "Graduation",
    progress: 50,
    potential: 8.5,
    tags: ["mobility", "students", "marketplace"],
    buriedAt: "2026-06-01T10:00:00Z",
    adopted: false,
    author: "Ahmed K.",
  },
  {
    id: "seed-2",
    title: "AI Study Architect",
    description:
      "Curates personalised learning paths from YouTube transcripts. Generates flashcards, quizzes, and weekly review plans automatically.",
    creatorNotes: "Prototype works on a single playlist. RAG pipeline sketched but not built.",
    category: "Education",
    cause: "Skill Gap",
    progress: 25,
    potential: 7.2,
    tags: ["ai", "edtech", "rag"],
    buriedAt: "2026-05-14T10:00:00Z",
    adopted: false,
    author: "Lena M.",
  },
  {
    id: "seed-3",
    title: "Hostel Review Network",
    description:
      "Verified student housing reviews with real-time vacancy tracking and rent transparency across cities.",
    category: "Education",
    cause: "Market Fit",
    progress: 35,
    potential: 6.8,
    tags: ["reviews", "housing"],
    buriedAt: "2026-04-22T10:00:00Z",
    adopted: false,
    author: "Sara P.",
  },
  {
    id: "seed-4",
    title: "Waste-Zero Kitchen",
    description:
      "Recipe generator that scans your fridge contents and proposes meals that use what expires soonest first.",
    category: "Social Impact",
    cause: "Team Conflict",
    progress: 60,
    potential: 9.1,
    tags: ["food", "sustainability", "ai"],
    buriedAt: "2026-03-30T10:00:00Z",
    adopted: false,
    author: "Diego R.",
  },
  {
    id: "seed-5",
    title: "Smart Attendance",
    description:
      "Bluetooth + face-verify attendance for classrooms. Anti-spoof, offline-friendly, ten-second check-in.",
    category: "Education",
    cause: "No Time",
    progress: 40,
    potential: 6.4,
    tags: ["iot", "edtech"],
    buriedAt: "2026-01-12T10:00:00Z",
    adopted: false,
    author: "Yusuf B.",
  },
  {
    id: "seed-6",
    title: "Internship Matching",
    description:
      "Matches students with internships using skill graphs rather than keywords. Lightweight, free for universities.",
    category: "Business",
    cause: "No Money",
    progress: 30,
    potential: 7.8,
    tags: ["jobs", "matching"],
    buriedAt: "2026-02-08T10:00:00Z",
    adopted: false,
    author: "Maya O.",
  },
  {
    id: "seed-7",
    title: "Pocket Therapist Journal",
    description:
      "A daily voice-journal that summarises mood patterns and flags signs of burnout for the user privately.",
    category: "Healthcare",
    cause: "Lost Interest",
    progress: 20,
    potential: 8.0,
    tags: ["mental-health", "voice"],
    buriedAt: "2025-11-05T10:00:00Z",
    adopted: false,
    author: "Noor A.",
  },
  {
    id: "seed-8",
    title: "Local Lore",
    description:
      "A neighbourhood storytelling app. Pins audio clips from elders to physical locations on a city map.",
    category: "Tech",
    cause: "Lost Interest",
    progress: 15,
    potential: 7.5,
    tags: ["audio", "geo", "culture"],
    buriedAt: "2025-10-19T10:00:00Z",
    adopted: false,
    author: "Tomás L.",
  },
  {
    id: "seed-9",
    title: "OpenLab Booker",
    description:
      "Slot booking for university maker labs with equipment-aware scheduling and a waitlist queue.",
    category: "Tech",
    cause: "Graduation",
    progress: 70,
    potential: 6.0,
    tags: ["scheduling", "campus"],
    buriedAt: "2025-12-01T10:00:00Z",
    adopted: false,
    author: "Hiro T.",
  },
];

export const CATEGORIES: Category[] = [
  "Tech",
  "Business",
  "Education",
  "Social Impact",
  "Healthcare",
];

export const CAUSES: CauseOfDeath[] = [
  "No Time",
  "No Money",
  "Lost Interest",
  "Team Conflict",
  "Graduation",
  "Skill Gap",
  "Market Fit",
];
