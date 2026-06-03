import { createFileRoute, Link } from "@tanstack/react-router";
import { useStore } from "@/lib/ideas-store";
import { TombstoneCard } from "@/components/TombstoneCard";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Decision Graveyard — A sanctuary for abandoned ideas" },
      {
        name: "description",
        content:
          "Bury ideas you've abandoned. Let others adopt and revive them. A dignified resting place for unfinished projects.",
      },
    ],
  }),
  component: Home,
});

function Home() {
  const ideas = useStore((s) => s.ideas);
  const revivals = useStore((s) => s.revivals);
  const newest = ideas.slice(0, 3);

  const totalBuried = ideas.length;
  const totalRevived = ideas.filter((i) => i.adopted).length + revivals.length;
  const successRate =
    totalBuried > 0 ? ((totalRevived / (totalBuried + revivals.length)) * 100).toFixed(1) : "0.0";

  return (
    <main>
      {/* Hero */}
      <section className="relative py-24 px-6 sm:px-12 overflow-hidden">
        <div className="absolute inset-0 candle-glow pointer-events-none" />
        <div className="max-w-6xl mx-auto text-center relative">
          <h1 className="font-display text-4xl sm:text-6xl text-foreground mb-6 text-balance max-w-[22ch] mx-auto leading-[1.05]">
            A sanctuary for the visions that{" "}
            <span className="italic text-primary">ran out of breath</span>
          </h1>
          <p className="text-muted-foreground text-lg mb-12 text-pretty max-w-[56ch] mx-auto">
            Ideas don't die; they simply wait for a new pair of hands. Explore the silent gallery
            of abandoned projects — from forgotten codebases to half-finished designs — waiting to
            be replanted.
          </p>

          <div className="flex flex-wrap justify-center gap-3 mb-14">
            <Link
              to="/bury"
              className="bg-primary text-primary-foreground font-semibold px-6 py-3 rounded-full hover:opacity-90 transition-opacity shadow-xl shadow-amber-900/10"
            >
              Bury an Idea
            </Link>
            <Link
              to="/graveyard"
              className="px-6 py-3 rounded-full ring-1 ring-border text-foreground hover:bg-surface-2 transition-colors"
            >
              Wander the graveyard
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-border rounded-2xl ring-1 ring-border overflow-hidden max-w-3xl mx-auto">
            <Stat label="Resting Ideas" value={totalBuried.toLocaleString()} />
            <Stat label="Successfully Revived" value={totalRevived.toLocaleString()} />
            <Stat label="Success Rate" value={`${successRate}%`} />
          </div>
        </div>
      </section>

      {/* Newest burials */}
      <section className="py-24 px-6 sm:px-12 bg-surface/30">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-end justify-between mb-12 gap-6 flex-wrap">
            <div className="space-y-2">
              <h2 className="font-display text-3xl text-foreground">Newest Burials</h2>
              <p className="text-muted-foreground text-sm max-w-[48ch]">
                Recently interred visions looking for a second life.
              </p>
            </div>
            <Link
              to="/graveyard"
              className="text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              View full gallery →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {newest.map((idea) => (
              <TombstoneCard key={idea.id} idea={idea} />
            ))}
          </div>
        </div>
      </section>

      {/* Revival teaser */}
      <section className="py-24 px-6 sm:px-12">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-4">
            Evidence of life after death
          </p>
          <h2 className="font-display text-3xl sm:text-4xl text-foreground mb-6">
            "{revivals[0]?.quote ?? "Some ideas were only sleeping."}"
          </h2>
          <p className="text-muted-foreground mb-8">
            — {revivals[0]?.reviver}, who revived{" "}
            <span className="text-foreground italic">{revivals[0]?.ideaTitle}</span>
          </p>
          <Link
            to="/revivals"
            className="inline-flex items-center text-sm font-medium text-primary group"
          >
            Read more revival stories
            <span className="ml-2 transition-transform group-hover:translate-x-1">→</span>
          </Link>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-surface/60 p-8">
      <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">{label}</p>
      <p className="text-3xl font-display text-foreground">{value}</p>
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="py-12 border-t border-border mt-12">
      <div className="max-w-6xl mx-auto px-6 sm:px-12 flex flex-col sm:flex-row justify-between items-center gap-6">
        <p className="text-[10px] uppercase tracking-widest text-muted-foreground">
          © 2026 Decision Graveyard • Memento Mori
        </p>
        <div className="flex gap-6 text-[10px] uppercase tracking-widest text-muted-foreground">
          <Link to="/graveyard" className="hover:text-foreground">
            Graveyard
          </Link>
          <Link to="/adopt" className="hover:text-foreground">
            Adopt
          </Link>
          <Link to="/revivals" className="hover:text-foreground">
            Revivals
          </Link>
        </div>
      </div>
    </footer>
  );
}
