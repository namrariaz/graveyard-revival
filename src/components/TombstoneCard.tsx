import { Link } from "@tanstack/react-router";
import type { Idea } from "@/lib/mock-data";

function formatBuried(iso: string) {
  const d = new Date(iso);
  return d.toLocaleDateString("en-US", { month: "long", year: "numeric" });
}

export function TombstoneCard({ idea }: { idea: Idea }) {
  return (
    <Link
      to="/ideas/$id"
      params={{ id: idea.id }}
      className="group relative flex flex-col bg-surface/60 p-8 rounded-t-[60px] rounded-b-2xl ring-1 ring-border hover:ring-primary/30 transition-all"
    >
      <div className="mb-6 flex justify-between items-start gap-3">
        <span className="text-[10px] uppercase tracking-widest text-muted-foreground">
          Buried {formatBuried(idea.buriedAt)}
        </span>
        <div className="px-2 py-0.5 rounded-full bg-surface-2 text-[10px] font-medium text-muted-foreground ring-1 ring-border whitespace-nowrap">
          {idea.cause}
        </div>
      </div>

      <h3 className="font-display text-xl text-foreground mb-3">{idea.title}</h3>
      <p className="text-sm text-muted-foreground text-pretty mb-8 leading-relaxed line-clamp-3">
        {idea.description}
      </p>

      <div className="mt-auto space-y-4">
        <div className="space-y-1.5">
          <div className="flex justify-between text-[10px] uppercase tracking-tighter text-muted-foreground font-medium">
            <span>Potential</span>
            <span>{idea.potential.toFixed(1)} / 10</span>
          </div>
          <div className="h-1 w-full bg-surface-2 rounded-full overflow-hidden">
            <div
              className="h-full bg-primary/50 rounded-full"
              style={{ width: `${idea.potential * 10}%` }}
            />
          </div>
        </div>

        <div className="w-full text-center text-xs font-medium py-3 rounded-lg bg-surface-2 text-foreground/80 ring-1 ring-border group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
          {idea.adopted ? "Adopted" : "View Tombstone"}
        </div>
      </div>
    </Link>
  );
}
