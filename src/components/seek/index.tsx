import type { PlaygroundEntry } from "../types";
import { Seek } from "./Seek";
import tsx from "./Seek.tsx?raw";
import css from "./seek.css?raw";

const entry: PlaygroundEntry = {
  slug: "seek",
  name: "Seek",
  summary: "A search icon that becomes a search field — one object whose width is the state.",
  description:
    "Press it and it yields, then springs open into a field with the lens staying put while the box grows around it. It leans a few pixels toward your cursor while shut, and closes again on Escape or when you leave it empty. It's also the search box on this site's landing page.",
  category: "Inputs",
  tags: ["search", "spring", "magnetic", "input"],
  author: { name: "bencho.dev", url: "https://bencho.dev" },
  dependencies: [],
  added: "2026-12-18",
  Component: () => <Seek />,
  source: [
    { file: "Seek.tsx", code: tsx },
    { file: "seek.css", code: css },
  ],
};

export default entry;
