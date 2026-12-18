import type { PlaygroundEntry } from "../types";
import { Slingshot } from "./Slingshot";
import "./Slingshot.css";
import tsx from "./Slingshot.tsx?raw";
import css from "./Slingshot.css?raw";

const entry: PlaygroundEntry = {
  slug: "slingshot",
  name: "Slingshot",
  summary: "An elastic socket you pull back and let go; the ball flies on an arc and bounces round the card.",
  description:
    "A ball sits in a rubbery socket in the middle of the card. Drag it back and the socket stretches into a capsule around both circles while an arrow inside the ball points where it will go. Let go and it launches — harder the further you pulled — then gravity, the walls and the floor take over until it rolls home and the band snaps back on a spring.",
  category: "Playful",
  tags: ["physics", "drag", "spring", "game"],
  author: { name: "bencho.dev", url: "https://bencho.dev/blocks/slingshot" },
  dependencies: ["lucide-react"],
  added: "2026-12-18",
  Component: Slingshot,
  source: [
    { file: "Slingshot.tsx", code: tsx },
    { file: "Slingshot.css", code: css },
  ],
};

export default entry;
