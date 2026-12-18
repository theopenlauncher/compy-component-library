import type { PlaygroundEntry } from "../types";
import { GlassDock } from "./GlassDock";
import "./GlassDock.css";
import "./dock-theme.css";
import tsx from "./GlassDock.tsx?raw";
import css from "./GlassDock.css?raw";

const entry: PlaygroundEntry = {
  slug: "dock",
  name: "Dock",
  summary: "A magnifying dock: icons swell on a smooth curve around the pointer, and one label glides along above them.",
  description:
    "Move along the bar and the icon under the pointer grows and rises while its neighbours ease up with it, so the whole row reads as one surface being pushed from below. A single label pill slides to whichever icon you're over and resizes to fit its name. Touch works too: slide a finger along it and lift to choose.",
  category: "Navigation",
  tags: ["dock", "magnify", "tooltip", "lucide"],
  author: { name: "bencho.dev", url: "https://bencho.dev/blocks/dock" },
  dependencies: ["lucide-react"],
  added: "2026-12-18",
  Component: () => (
    <div className="dock-demo">
      <GlassDock />
    </div>
  ),
  source: [
    { file: "GlassDock.tsx", code: tsx },
    { file: "GlassDock.css", code: css },
  ],
};

export default entry;
