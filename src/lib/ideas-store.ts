import { useSyncExternalStore } from "react";
import { seedIdeas, type Idea, type Revival } from "./mock-data";

const STORAGE_KEY = "decision-graveyard-state-v1";

type State = {
  ideas: Idea[];
  revivals: Revival[];
};

function load(): State {
  if (typeof window === "undefined") {
    return { ideas: seedIdeas, revivals: seedRevivals() };
  }
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const initial = { ideas: seedIdeas, revivals: seedRevivals() };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(initial));
      return initial;
    }
    return JSON.parse(raw) as State;
  } catch {
    return { ideas: seedIdeas, revivals: seedRevivals() };
  }
}

function seedRevivals(): Revival[] {
  return [
    {
      id: "r1",
      ideaTitle: "Campus Ride Sharing",
      reviver: "Marcus Thorne",
      revivedYear: 2025,
      buriedYear: 2023,
      quote:
        "I found the original UI sketches in the graveyard. The founder had the right vision but graduated before the backend was ready. Three months later we crossed 10k users.",
      currentImpact: "10,000+ active users",
      formerStatus: "Abandoned for 2 years",
    },
    {
      id: "r2",
      ideaTitle: "Food Sharing Network",
      reviver: "Priya Anand",
      revivedYear: 2026,
      buriedYear: 2024,
      quote:
        "The eulogy mentioned a partnership with a single restaurant. I picked up that thread and now we serve 50,000 meals a month.",
      currentImpact: "50,000 meals served / month",
      formerStatus: "Abandoned for 18 months",
    },
    {
      id: "r3",
      ideaTitle: "Lecture Loop",
      reviver: "Kenji Watanabe",
      revivedYear: 2026,
      buriedYear: 2025,
      quote:
        "Adopted a half-built transcription tool and shipped it in 6 weekends. It now helps deaf students in 12 universities.",
      currentImpact: "12 universities onboarded",
      formerStatus: "Abandoned for 8 months",
    },
  ];
}

let state: State = load();
const listeners = new Set<() => void>();

function persist() {
  if (typeof window !== "undefined") {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }
  listeners.forEach((l) => l());
}

function subscribe(l: () => void) {
  listeners.add(l);
  return () => listeners.delete(l);
}

export function useStore<T>(selector: (s: State) => T): T {
  return useSyncExternalStore(
    subscribe,
    () => selector(state),
    () => selector(state),
  );
}

export function getIdea(id: string) {
  return state.ideas.find((i) => i.id === id);
}

export function addIdea(input: Omit<Idea, "id" | "buriedAt" | "adopted" | "adoptedBy">) {
  const idea: Idea = {
    ...input,
    id: crypto.randomUUID(),
    buriedAt: new Date().toISOString(),
    adopted: false,
  };
  state = { ...state, ideas: [idea, ...state.ideas] };
  persist();
  return idea;
}

export function adoptIdea(id: string, adopter: string) {
  state = {
    ...state,
    ideas: state.ideas.map((i) =>
      i.id === id ? { ...i, adopted: true, adoptedBy: adopter } : i,
    ),
  };
  persist();
}
