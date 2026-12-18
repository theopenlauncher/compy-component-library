import type { PlaygroundEntry } from "../types";
import { Reactions } from "./Reactions";
import "./Reactions.css";
import tsx from "./Reactions.tsx?raw";
import css from "./Reactions.css?raw";

const entry: PlaygroundEntry = {
  slug: "emoji-reactions",
  name: "Emoji Reactions",
  summary: "A message that turns into an emoji picker; your pick flies down to its chip and the count rolls up.",
  description:
    "Press the react button and the message's own pill stretches into a row of emoji, its words blurring away as the faces rise in. The one under the pointer pops big with a small label. Pick it and a copy arcs down to its reaction chip, lands with a squash, and the count rolls up a digit — then the pill turns back into the message. Chips you're in are tinted.",
  category: "Social",
  tags: ["emoji", "reactions", "picker", "framer-motion"],
  author: { name: "bencho.dev", url: "https://bencho.dev/blocks/emoji-reactions" },
  dependencies: ["framer-motion", "lucide-react"],
  added: "2026-12-18",
  Component: Reactions,
  source: [
    { file: "Reactions.tsx", code: tsx },
    { file: "Reactions.css", code: css },
  ],
};

export default entry;
