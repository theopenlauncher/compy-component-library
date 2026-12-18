import type { PlaygroundEntry } from "../types";
import { SlideConfirm } from "./SlideConfirm";
import "./SlideConfirm.css";
import tsx from "./SlideConfirm.tsx?raw";
import css from "./SlideConfirm.css?raw";

const entry: PlaygroundEntry = {
  slug: "slide-confirm",
  name: "Slide to Confirm",
  summary: "A handle you drag across a track; past the mark it finishes on its own and unfurls into a check.",
  description:
    "Push the handle across the track and it follows your finger exactly; past the mark it takes over and finishes the trip. On commit the handle itself opens out leftward to fill the track while its arrow turns into a check — one shape changing rather than a second element appearing, with the right edge planted the whole time.",
  category: "Buttons",
  tags: ["slider", "confirm", "drag", "framer-motion"],
  author: { name: "bencho.dev", url: "https://bencho.dev/blocks/slide-confirm" },
  dependencies: ["framer-motion", "lucide-react"],
  added: "2026-12-18",
  Component: SlideConfirm,
  source: [
    { file: "SlideConfirm.tsx", code: tsx },
    { file: "SlideConfirm.css", code: css },
  ],
};

export default entry;
