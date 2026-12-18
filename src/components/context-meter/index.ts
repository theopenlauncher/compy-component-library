import type { PlaygroundEntry } from "../types";
import { ContextMeter } from "./ContextMeter";
import "./ContextMeter.css";
import tsx from "./ContextMeter.tsx?raw";
import css from "./ContextMeter.css?raw";

const entry: PlaygroundEntry = {
  slug: "context-meter",
  name: "Context Meter",
  summary: "A model's context window drawn as a field of dots, one per thousand tokens, with a compact that ripples.",
  description:
    "Every dot is a thousand tokens, and each kind of content — system, tools, memory, files, chat — fills its own band in its own strength of ink. Hover a chip or any dot to light that kind and roll the big number to its share. Compact folds the conversation down: dots go out in a ripple from the far end and the count rolls down with them.",
  category: "Data",
  tags: ["ai", "meter", "dots", "framer-motion"],
  author: { name: "bencho.dev", url: "https://bencho.dev/blocks/context-meter" },
  dependencies: ["framer-motion"],
  added: "2026-12-18",
  Component: ContextMeter,
  source: [
    { file: "ContextMeter.tsx", code: tsx },
    { file: "ContextMeter.css", code: css },
  ],
};

export default entry;
