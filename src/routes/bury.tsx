import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { addIdea } from "@/lib/ideas-store";
import { CATEGORIES, CAUSES, type Category, type CauseOfDeath } from "@/lib/mock-data";
import { SiteFooter } from "./index";

export const Route = createFileRoute("/bury")({
  head: () => ({
    meta: [
      { title: "Bury an Idea — Decision Graveyard" },
      {
        name: "description",
        content:
          "Release your abandoned idea back into the world. Someone else may breathe new life into it.",
      },
      { property: "og:title", content: "The Rite of Burial" },
      {
        property: "og:description",
        content: "Honour the idea you couldn't finish. Lay it to rest so another can revive it.",
      },
    ],
  }),
  component: BuryPage,
});

function BuryPage() {
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [description, setDescription] = useState("");
  const [creatorNotes, setCreatorNotes] = useState("");
  const [category, setCategory] = useState<Category>("Tech");
  const [cause, setCause] = useState<CauseOfDeath>("No Time");
  const [progress, setProgress] = useState(30);
  const [potential, setPotential] = useState(7);
  const [tags, setTags] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;
    const idea = addIdea({
      title: title.trim(),
      author: author.trim() || "Anonymous",
      description: description.trim(),
      creatorNotes: creatorNotes.trim() || undefined,
      category,
      cause,
      progress,
      potential,
      tags: tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
    });
    navigate({ to: "/ideas/$id", params: { id: idea.id } });
  }

  return (
    <main className="py-20 px-6 sm:px-12">
      <div className="max-w-3xl mx-auto">
        <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-4">
          Section III
        </p>
        <h1 className="font-display text-4xl sm:text-5xl text-foreground mb-4">
          The Rite of Burial
        </h1>
        <p className="text-muted-foreground mb-12 max-w-[56ch]">
          Release your idea back into the world. Be honest about its passing, so others may learn
          from its journey — and perhaps continue it.
        </p>

        <form
          onSubmit={handleSubmit}
          className="bg-surface/60 rounded-3xl ring-1 ring-border p-8 sm:p-12 relative overflow-hidden space-y-8"
        >
          <div className="absolute -top-20 -right-20 w-64 h-64 candle-glow rounded-full pointer-events-none" />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 relative">
            <Field label="Idea Name">
              <input
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Food Sharing Network"
                className={inputCls}
              />
            </Field>
            <Field label="Your Name">
              <input
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder="Anonymous"
                className={inputCls}
              />
            </Field>
            <Field label="Category">
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as Category)}
                className={inputCls}
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Cause of Death">
              <select
                value={cause}
                onChange={(e) => setCause(e.target.value as CauseOfDeath)}
                className={inputCls}
              >
                {CAUSES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </Field>
            <Field label={`Progress: ${progress}%`}>
              <input
                type="range"
                min={0}
                max={100}
                value={progress}
                onChange={(e) => setProgress(Number(e.target.value))}
                className="w-full accent-[var(--color-primary)]"
              />
            </Field>
            <Field label={`Potential: ${potential.toFixed(1)} / 10`}>
              <input
                type="range"
                min={0}
                max={10}
                step={0.1}
                value={potential}
                onChange={(e) => setPotential(Number(e.target.value))}
                className="w-full accent-[var(--color-primary)]"
              />
            </Field>
            <div className="sm:col-span-2">
              <Field label="Brief Eulogy (Description)">
                <textarea
                  required
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="What was the spark? Why did the fire go out?"
                  className={`${inputCls} resize-none`}
                />
              </Field>
            </div>
            <div className="sm:col-span-2">
              <Field label="Creator Notes (optional)">
                <textarea
                  rows={3}
                  value={creatorNotes}
                  onChange={(e) => setCreatorNotes(e.target.value)}
                  placeholder="Anything an adopter should know — stack, links, design files..."
                  className={`${inputCls} resize-none`}
                />
              </Field>
            </div>
            <div className="sm:col-span-2">
              <Field label="Tags (comma separated)">
                <input
                  value={tags}
                  onChange={(e) => setTags(e.target.value)}
                  placeholder="ai, mobile, students"
                  className={inputCls}
                />
              </Field>
            </div>
          </div>

          <div className="relative">
            <button
              type="submit"
              className="w-full sm:w-auto bg-primary text-primary-foreground font-semibold px-10 py-3.5 rounded-full hover:opacity-90 transition-opacity shadow-xl shadow-amber-900/10"
            >
              ⚰ Lay to Rest
            </button>
          </div>
        </form>
      </div>
      <div className="mt-24">
        <SiteFooter />
      </div>
    </main>
  );
}

const inputCls =
  "w-full bg-background/60 border-none ring-1 ring-border rounded-lg p-3 text-sm focus:ring-primary/50 outline-none transition-all appearance-none";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="space-y-2 block">
      <span className="text-xs uppercase tracking-widest text-muted-foreground font-medium block">
        {label}
      </span>
      {children}
    </label>
  );
}
