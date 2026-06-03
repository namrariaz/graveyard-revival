import { createFileRoute } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { useStore } from "@/lib/ideas-store";
import { TombstoneCard } from "@/components/TombstoneCard";
import { CATEGORIES, CAUSES } from "@/lib/mock-data";
import { SiteFooter } from "./index";

export const Route = createFileRoute("/graveyard")({
  head: () => ({
    meta: [
      { title: "The Graveyard — Decision Graveyard" },
      {
        name: "description",
        content:
          "Wander the silent gallery of buried ideas. Filter by category, cause of death, or search by name.",
      },
      { property: "og:title", content: "The Graveyard" },
      {
        property: "og:description",
        content: "A silent gallery of abandoned ideas, each waiting for a new pair of hands.",
      },
    ],
  }),
  component: Graveyard,
});

function Graveyard() {
  const ideas = useStore((s) => s.ideas);
  const [category, setCategory] = useState<string>("All");
  const [cause, setCause] = useState<string>("All");
  const [q, setQ] = useState("");

  const filtered = useMemo(() => {
    return ideas.filter((i) => {
      if (category !== "All" && i.category !== category) return false;
      if (cause !== "All" && i.cause !== cause) return false;
      if (q && !i.title.toLowerCase().includes(q.toLowerCase())) return false;
      return true;
    });
  }, [ideas, category, cause, q]);

  return (
    <main>
      <section className="px-6 sm:px-12 pt-20 pb-10">
        <div className="max-w-6xl mx-auto">
          <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-4">
            Section II
          </p>
          <h1 className="font-display text-4xl sm:text-5xl text-foreground mb-4">
            The Graveyard
          </h1>
          <p className="text-muted-foreground max-w-[60ch]">
            {ideas.length} tombstones rest here. Each one is a vision someone once chased. Find
            one that calls to you.
          </p>
        </div>
      </section>

      <section className="px-6 sm:px-12 pb-8">
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-4 items-stretch lg:items-center justify-between">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search tombstones..."
            className="bg-surface/60 ring-1 ring-border rounded-full px-5 py-2.5 text-sm w-full lg:max-w-sm focus:ring-primary/40 outline-none transition-all"
          />
          <div className="flex flex-wrap gap-2">
            <Pill active={category === "All"} onClick={() => setCategory("All")}>
              All categories
            </Pill>
            {CATEGORIES.map((c) => (
              <Pill key={c} active={category === c} onClick={() => setCategory(c)}>
                {c}
              </Pill>
            ))}
          </div>
        </div>
        <div className="max-w-6xl mx-auto flex flex-wrap gap-2 mt-4">
          <Pill subtle active={cause === "All"} onClick={() => setCause("All")}>
            Any cause
          </Pill>
          {CAUSES.map((c) => (
            <Pill subtle key={c} active={cause === c} onClick={() => setCause(c)}>
              ☠ {c}
            </Pill>
          ))}
        </div>
      </section>

      <section className="px-6 sm:px-12 pb-24">
        <div className="max-w-6xl mx-auto">
          {filtered.length === 0 ? (
            <div className="text-center py-24 text-muted-foreground">
              <p className="font-display text-2xl mb-2">No stones match.</p>
              <p className="text-sm">Try widening the filters.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filtered.map((idea) => (
                <TombstoneCard key={idea.id} idea={idea} />
              ))}
            </div>
          )}
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}

function Pill({
  children,
  active,
  subtle,
  onClick,
}: {
  children: React.ReactNode;
  active?: boolean;
  subtle?: boolean;
  onClick?: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={[
        "px-3 py-1.5 rounded-full text-xs ring-1 transition-colors",
        active
          ? "bg-primary text-primary-foreground ring-primary"
          : subtle
            ? "ring-border text-muted-foreground hover:text-foreground hover:bg-surface-2"
            : "ring-border text-foreground hover:bg-surface-2",
      ].join(" ")}
    >
      {children}
    </button>
  );
}
