import { createFileRoute } from "@tanstack/react-router";
import { useStore } from "@/lib/ideas-store";
import { SiteFooter } from "./index";

export const Route = createFileRoute("/revivals")({
  head: () => ({
    meta: [
      { title: "Revival Stories — Decision Graveyard" },
      {
        name: "description",
        content:
          "Real ideas that were buried, adopted, and brought back to life. Proof that nothing is ever truly finished.",
      },
      { property: "og:title", content: "Revival Stories" },
      {
        property: "og:description",
        content: "Buried ideas brought back to life by new hands.",
      },
    ],
  }),
  component: Revivals,
});

function Revivals() {
  const revivals = useStore((s) => s.revivals);
  const adoptedIdeas = useStore((s) => s.ideas.filter((i) => i.adopted));

  return (
    <main>
      <section className="px-6 sm:px-12 pt-20 pb-12 text-center">
        <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-4">
          Section V
        </p>
        <h1 className="font-display text-4xl sm:text-5xl text-foreground mb-4">
          Evidence of life after death
        </h1>
        <p className="text-muted-foreground max-w-[60ch] mx-auto">
          These projects were once buried in the dust. Today, they serve real people across the
          globe.
        </p>
      </section>

      <section className="px-6 sm:px-12 pb-24">
        <div className="max-w-4xl mx-auto space-y-12">
          {revivals.map((r) => (
            <article
              key={r.id}
              className="bg-surface/60 ring-1 ring-border rounded-3xl p-8 sm:p-12 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-48 h-48 candle-glow rounded-full pointer-events-none" />
              <div className="relative">
                <div className="flex items-center gap-4 mb-6">
                  <div className="size-12 rounded-full bg-primary/15 flex items-center justify-center text-primary font-display italic text-xl">
                    {r.reviver.charAt(0)}
                  </div>
                  <div>
                    <h2 className="font-display text-2xl text-foreground">{r.ideaTitle}</h2>
                    <p className="text-xs text-muted-foreground">
                      Revived by {r.reviver} in {r.revivedYear}
                    </p>
                  </div>
                </div>

                <p className="font-display italic text-xl text-foreground/90 leading-snug mb-8">
                  "{r.quote}"
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 border-t border-border pt-6">
                  <Stat label="Buried" value={String(r.buriedYear)} />
                  <Stat label="Revived" value={String(r.revivedYear)} />
                  <Stat label="Current Impact" value={r.currentImpact} />
                </div>
              </div>
            </article>
          ))}

          {adoptedIdeas.length > 0 && (
            <div>
              <h3 className="font-display text-2xl text-foreground mb-6">Freshly Adopted</h3>
              <div className="space-y-3">
                {adoptedIdeas.map((i) => (
                  <div
                    key={i.id}
                    className="bg-surface/40 ring-1 ring-border rounded-2xl p-5 flex items-center justify-between gap-4"
                  >
                    <div>
                      <p className="text-foreground font-medium">{i.title}</p>
                      <p className="text-xs text-muted-foreground">
                        Adopted by {i.adoptedBy}
                      </p>
                    </div>
                    <span className="text-primary text-sm">🕯 New chapter</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-[10px] uppercase tracking-widest text-muted-foreground mb-1">{label}</p>
      <p className="text-sm text-foreground">{value}</p>
    </div>
  );
}
