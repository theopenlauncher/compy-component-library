import type { PlaygroundEntry } from "../types";
import { Like } from "./Like";
import "./Like.css";
import tsx from "./Like.tsx?raw";
import css from "./Like.css?raw";

const entry: PlaygroundEntry = {
  slug: "like",
  name: "Like",
  summary: "A like button whose heart blooms into a ring of confetti while the count rolls up like an odometer.",
  description:
    "A heart and a count in one pill. Press it and the heart vanishes, a disc blooms where it was and hollows into a ring, seven pairs of coloured dots burst off it, and the heart springs back in red, past its size. Only the digits that change roll — 1,299 to 1,300 turns three wheels, each a beat after the one to its right — up when you like, down when you take it back.",
  category: "Buttons",
  tags: ["button", "confetti", "counter", "framer-motion"],
  author: { name: "bencho.dev", url: "https://bencho.dev/blocks/like" },
  dependencies: ["framer-motion", "lucide-react"],
  added: "2026-12-18",
  Component: Like,
  source: [
    { file: "Like.tsx", code: tsx },
    { file: "Like.css", code: css },
  ],
};

export default entry;
