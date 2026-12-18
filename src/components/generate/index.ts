import type { PlaygroundEntry } from "../types";
import { Generate } from "./Generate";
import "./Generate.css";
import tsx from "./Generate.tsx?raw";
import css from "./Generate.css?raw";

const entry: PlaygroundEntry = {
  slug: "generate",
  name: "Generate",
  summary: "A picture that forms like a generated image: big shapes first, then form, then grain, under a liquid ripple.",
  description:
    "Press Generate and the image arrives the way generated pictures do — first a few heavily blurred, high-contrast masses, then the blur lets go so the shapes find their edges, and only at the end does the fine grain come in. A drifting SVG ripple keeps the surface liquid until it settles.",
  category: "Media",
  tags: ["ai", "image", "svg-filter", "loading"],
  author: { name: "bencho.dev", url: "https://bencho.dev/blocks/generate" },
  dependencies: [],
  added: "2026-12-18",
  Component: Generate,
  source: [
    { file: "Generate.tsx", code: tsx },
    { file: "Generate.css", code: css },
  ],
};

export default entry;
