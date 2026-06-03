import { createFileRoute } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { useStore } from "@/lib/ideas-store";
import { TombstoneCard } from "@/components/TombstoneCard";
import { CATEGORIES } from "@/lib/mock-data";
import { SiteFooter } from "./index";

export const Route = createFileRoute("/adopt")({
  head: () => ({
    meta: [
      { title: "Adoption Center — Decision Graveyard" },
      {
        name: "description",
        content:
          "Ideas available for adoption. Filter by Tech, Business, Education, Social Impact, or Healthcare.",
      },
      { property: "og:title", content: "Adoption Center" },
      {
        property: "og:description",
        content: "Pick up an abandoned idea and give it a second life.",
      },
    ],
  }),
  component: AdoptionCenter,
});

function AdoptionCenter() {
  const ideas = useStore((s) => s.ideas);
  const [filter, setFilter] = useState<string>("All");

  const available = useMemo(
    () =>
      ideas
        .filter((i) => !i.adopted)
        .filter((i) => filter === "All" || i.category === filter),
    [ideas, filter],
  );

  return (
    <main>
      <section className="px-6 sm:px-12 pt-20 pb-12 text-center">
        <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-4">
          Section IV
        </p>
        <h1 className="font-display text-4xl sm:text-5xl text-foreground mb-4">
          Adoption Center
        </h1>
        <p className="text-muted-foreground max-w-[56ch] mx-auto">
          These ideas are waiting for new hands. Filter by the world they belong to.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-2">
          <FilterChip active={filter === "All"} onClick={() => setFilter("All")}>
            All
          </FilterChip>
          {CATEGORIES.map((c) => (
            <FilterChip key={c} active={filter === c} onClick={() => setFilter(c)}>
              {c}
            </FilterChip>
          ))}
        </div>
      </section>

      <section className="px-6 sm:px-12 pb-24">
        <div className="max-w-6xl mx-auto">
          {available.length === 0 ? (
            <p className="text-center text-muted-foreground py-16">
              Every idea here has found a new shepherd.
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {available.map((i) => (
                <TombstoneCard key={i.id} idea={i} />
              ))}
            </div>
          )}
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}

function FilterChip({
  children,
  active,
  onClick,
}: {
  children: React.ReactNode;
  active?: boolean;
  onClick?: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={[
        "px-4 py-2 rounded-full text-sm ring-1 transition-colors",
        active
          ? "bg-primary text-primary-foreground ring-primary"
          : "ring-border text-muted-foreground hover:text-foreground hover:bg-surface-2",
      ].join(" ")}
    >
      {children}
    </button>
  );
}
