import type { PlaygroundEntry } from "../types";
import { StackedBars } from "./StackedBars";
import tsx from "./StackedBars.tsx?raw";
import css from "./StackedBars.css?raw";

const entry: PlaygroundEntry = {
  slug: "stacked-bars",
  name: "Stacked Bars",
  summary: "A stacked bar chart you scrub along — a ring hugs the column, the rest step back, a tooltip glides beside it.",
  description:
    "Traffic by source for every day or week, with bounced visits hanging below the baseline. Run the pointer along it and a ring wraps the whole stack while a tooltip springs beside it with the date, total and top sources. Switching Day / Week eases every segment to its new height, left to right, and the headline total pops in digit by digit.",
  category: "Data",
  tags: ["chart", "tooltip", "spring", "framer-motion"],
  author: { name: "bencho.dev", url: "https://bencho.dev/blocks/stacked-bars" },
  dependencies: ["framer-motion"],
  added: "2026-12-18",
  Component: StackedBars,
  source: [
    { file: "StackedBars.tsx", code: tsx },
    { file: "StackedBars.css", code: css },
  ],
};

export default entry;
