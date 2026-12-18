import type { PlaygroundEntry } from "../types";
import { Compare } from "./Compare";
import "./Compare.css";
import tsx from "./Compare.tsx?raw";
import css from "./Compare.css?raw";

const entry: PlaygroundEntry = {
  slug: "image-compare",
  name: "Image Compare",
  summary: "A before/after slider whose line bends like jelly when you swing it and glides when you flick it.",
  description:
    "Drag the line across one picture to see two states of it. The knob sits right under your finger but the ends of the line follow on a loose spring, so a fast swing bows the line into a curve — and the picture's cut bends with it — before it wobbles straight. Flick it and it glides to the edge; the back layer drifts a little against the line to give the wipe some depth.",
  category: "Media",
  tags: ["before-after", "slider", "spring", "image"],
  author: { name: "bencho.dev", url: "https://bencho.dev/blocks/image-compare" },
  dependencies: [],
  added: "2026-12-18",
  Component: Compare,
  source: [
    { file: "Compare.tsx", code: tsx },
    { file: "Compare.css", code: css },
  ],
};

export default entry;
