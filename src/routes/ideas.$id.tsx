import { createFileRoute, Link, notFound, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { adoptIdea, getIdea, useStore } from "@/lib/ideas-store";
import { SiteFooter } from "./index";

export const Route = createFileRoute("/ideas/$id")({
  head: ({ params }) => {
    const idea = getIdea(params.id);
    const title = idea ? `${idea.title} — Decision Graveyard` : "Tombstone — Decision Graveyard";
    const description = idea
      ? `${idea.title}: ${idea.description.slice(0, 140)}`
      : "An idea laid to rest in the Decision Graveyard.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: idea ? idea.title : "Tombstone" },
        { property: "og:description", content: description },
      ],
    };
  },
  loader: ({ params }) => {
    const idea = getIdea(params.id);
    if (!idea) throw notFound();
    return { idea };
  },
  component: IdeaDetail,
});

function IdeaDetail() {
  const { id } = Route.useParams();
  const idea = useStore((s) => s.ideas.find((i) => i.id === id));
  const navigate = useNavigate();
  const [showAdopt, setShowAdopt] = useState(false);
  const [adopter, setAdopter] = useState("");

  if (!idea) {
    return (
      <main className="py-32 text-center">
        <p className="font-display text-3xl mb-2">This tombstone has eroded.</p>
        <Link to="/graveyard" className="text-primary">
          ← Back to the graveyard
        </Link>
      </main>
    );
  }

  const buried = new Date(idea.buriedAt).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  function handleAdopt(e: React.FormEvent) {
    e.preventDefault();
    if (!adopter.trim()) return;
    adoptIdea(idea!.id, adopter.trim());
    setShowAdopt(false);
    navigate({ to: "/revivals" });
  }

  return (
    <main>
      <section className="px-6 sm:px-12 py-20 relative overflow-hidden">
        <div className="absolute inset-0 candle-glow pointer-events-none" />
        <div className="max-w-4xl mx-auto relative">
          <Link
            to="/graveyard"
            className="text-xs uppercase tracking-widest text-muted-foreground hover:text-primary"
          >
            ← Back to graveyard
          </Link>

          <div className="mt-8 bg-surface/60 ring-1 ring-border rounded-t-[120px] rounded-b-3xl p-10 sm:p-16 text-center">
            <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-2">
              Here lies
            </p>
            <h1 className="font-display text-4xl sm:text-5xl text-foreground mb-3">
              {idea.title}
            </h1>
            <p className="text-sm text-muted-foreground italic">
              Buried {buried} • by {idea.author}
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-2">
              <Badge>☠ {idea.cause}</Badge>
              <Badge>{idea.category}</Badge>
              {idea.adopted && <Badge accent>🕯 Revived by {idea.adoptedBy}</Badge>}
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 sm:px-12 pb-24">
        <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <Block title="Eulogy">
              <p className="text-foreground/90 leading-relaxed">{idea.description}</p>
            </Block>

            {idea.creatorNotes && (
              <Block title="Creator Notes">
                <p className="text-muted-foreground leading-relaxed whitespace-pre-wrap">
                  {idea.creatorNotes}
                </p>
              </Block>
            )}

            {idea.tags.length > 0 && (
              <Block title="Tags">
                <div className="flex flex-wrap gap-2">
                  {idea.tags.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 rounded-full bg-surface-2 ring-1 ring-border text-xs text-muted-foreground"
                    >
                      #{t}
                    </span>
                  ))}
                </div>
              </Block>
            )}
          </div>

          <aside className="space-y-6">
            <div className="bg-surface/60 ring-1 ring-border rounded-2xl p-6 space-y-5">
              <Meter label="Potential" value={idea.potential * 10} display={`${idea.potential.toFixed(1)}/10`} />
              <Meter label="Execution" value={idea.progress} display={`${idea.progress}%`} />
              <Meter
                label="Chance of Revival"
                value={Math.min(100, idea.potential * 8 + (100 - idea.progress) * 0.2)}
                display={
                  idea.potential >= 8 ? "High" : idea.potential >= 6 ? "Medium" : "Faint"
                }
              />
            </div>

            {!idea.adopted ? (
              <button
                onClick={() => setShowAdopt(true)}
                className="w-full bg-primary text-primary-foreground font-semibold px-6 py-4 rounded-full hover:opacity-90 transition-opacity shadow-xl shadow-amber-900/10"
              >
                🕯 Adopt This Idea
              </button>
            ) : (
              <div className="w-full text-center bg-surface-2 ring-1 ring-border rounded-full px-6 py-4 text-sm text-muted-foreground">
                Adopted by{" "}
                <span className="text-foreground font-medium">{idea.adoptedBy}</span>
              </div>
            )}
          </aside>
        </div>
      </section>

      {showAdopt && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm grid place-items-center px-4">
          <form
            onSubmit={handleAdopt}
            className="bg-surface ring-1 ring-border rounded-2xl p-8 w-full max-w-md space-y-6"
          >
            <div>
              <h3 className="font-display text-2xl text-foreground mb-1">
                Light a candle for "{idea.title}"
              </h3>
              <p className="text-sm text-muted-foreground">
                By adopting, you commit to picking up where it was left.
              </p>
            </div>
            <label className="block space-y-2">
              <span className="text-xs uppercase tracking-widest text-muted-foreground">
                Your name
              </span>
              <input
                autoFocus
                value={adopter}
                onChange={(e) => setAdopter(e.target.value)}
                placeholder="Sara P."
                className={
                  "w-full bg-background/60 ring-1 ring-border rounded-lg p-3 text-sm focus:ring-primary/50 outline-none"
                }
              />
            </label>
            <div className="flex gap-3 justify-end">
              <button
                type="button"
                onClick={() => setShowAdopt(false)}
                className="px-5 py-2 rounded-full text-sm text-muted-foreground hover:text-foreground"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-full bg-primary text-primary-foreground font-semibold text-sm"
              >
                🕯 Adopt
              </button>
            </div>
          </form>
        </div>
      )}

      <SiteFooter />
    </main>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="text-xs uppercase tracking-[0.25em] text-muted-foreground font-medium mb-3">
        {title}
      </h2>
      <div className="bg-surface/40 ring-1 ring-border rounded-2xl p-6">{children}</div>
    </div>
  );
}

function Badge({ children, accent }: { children: React.ReactNode; accent?: boolean }) {
  return (
    <span
      className={[
        "px-3 py-1 rounded-full text-xs font-medium ring-1",
        accent
          ? "bg-primary/15 text-primary ring-primary/30"
          : "bg-surface-2 text-muted-foreground ring-border",
      ].join(" ")}
    >
      {children}
    </span>
  );
}

function Meter({ label, value, display }: { label: string; value: number; display: string }) {
  return (
    <div className="space-y-1.5">
      <div className="flex justify-between text-[10px] uppercase tracking-widest text-muted-foreground">
        <span>{label}</span>
        <span className="text-foreground">{display}</span>
      </div>
      <div className="h-1 w-full bg-surface-2 rounded-full overflow-hidden">
        <div
          className="h-full bg-primary/70 rounded-full"
          style={{ width: `${Math.max(0, Math.min(100, value))}%` }}
        />
      </div>
    </div>
  );
}
