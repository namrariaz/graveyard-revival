# Decision Graveyard
A sanctuary for abandoned ideas — where visions that "ran out of breath" are buried with dignity and discovered by new hands.
## The Concept
Thousands of good ideas die every day because people lose motivation, get busy, graduate, or don't have the skills to continue. Decision Graveyard is a platform where those ideas are not forgotten — they are **buried** with a proper eulogy so someone else can **adopt** and revive them.
## Features
| Feature | Description |
|--------|-------------|
| **Bury an Idea** | Submit a project with title, description, cause of death, progress %, and potential score. |
| **The Graveyard** | Browse all buried ideas in a cemetery-style gallery. Filter by category, cause of death, or search by name. |
| **Tombstone Cards** | Each idea is rendered as a tombstone with "Cause of Death" chips, progress & potential meters, and category tags. |
| **Idea Detail** | Click any tombstone to open its full story — including creator notes, stats, and an option to adopt. |
| **Adoption Center** | Filtered view of ideas available for adoption. Claim one and give it a second life. |
| **Revival Stories** | Real (mock) stories of ideas that were buried and later revived with impact metrics. |
| **Live Stats** | Real-time counters for ideas buried, revived, and overall success rate. |
| **Persistent State** | Ideas and adoptions survive page refreshes via `localStorage`. |
## Tech Stack
- **Framework:** [TanStack Start](https://tanstack.com/start) v1 — full-stack React with SSR/SSG
- **Routing:** File-based routing via `@tanstack/react-router`
- **Styling:** Tailwind CSS v4 with custom `oklch` design tokens
- **Fonts:** Fraunces (display serif) + Public Sans (body)
- **State:** Custom `useSyncExternalStore` store with `localStorage` persistence
- **Icons:** Lucide React
- **UI Components:** Radix UI primitives via shadcn/ui
## Run Locally
### Prerequisites
- [Bun](https://bun.sh) installed (or Node.js 20+)
### Steps
```bash
# 1. Clone the repo
git clone <your-repo-url>
cd decision-graveyard
# 2. Install dependencies
bun install
# 3. Start the dev server
bun dev
```
### Other Commands
| Command | Description |
|--------|-------------|
| `bun dev` | Start development server with HMR |
| `bun run build` | Production build |
| `bun run preview` | Preview production build |
| `bun run lint` | Run ESLint |
| `bun run format` | Format code with Prettier |

> *"Ideas don't die; they simply wait for a new pair of hands."*
