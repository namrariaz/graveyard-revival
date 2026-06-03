import { Link } from "@tanstack/react-router";

const navItems = [
  { to: "/graveyard", label: "The Graveyard" },
  { to: "/adopt", label: "Adoption Center" },
  { to: "/revivals", label: "Revival Stories" },
] as const;

export function Navbar() {
  return (
    <nav className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="max-w-6xl mx-auto py-4 px-6 sm:px-12 flex items-center justify-between gap-6">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="size-6 rounded-full border border-primary/40 flex items-center justify-center">
            <div className="size-1.5 rounded-full bg-primary animate-[flicker_4s_ease-in-out_infinite]" />
          </div>
          <span className="font-display font-medium text-foreground tracking-tight">
            Decision Graveyard
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeProps={{ className: "text-primary" }}
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              {item.label}
            </Link>
          ))}
          <Link
            to="/bury"
            className="bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-semibold hover:opacity-90 transition-opacity"
          >
            Bury an Idea
          </Link>
        </div>

        <Link
          to="/bury"
          className="md:hidden bg-primary text-primary-foreground px-3 py-1.5 rounded-full text-xs font-semibold"
        >
          Bury
        </Link>
      </div>
    </nav>
  );
}
