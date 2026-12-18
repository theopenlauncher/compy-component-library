import type { PlaygroundEntry } from "../types";
import { Huddle } from "./Huddle";
import tsx from "./Huddle.tsx?raw";
import css from "./huddle.css?raw";

const entry: PlaygroundEntry = {
  slug: "huddle",
  name: "Huddle",
  summary: "A voice room where people pop in, the row makes room, and a wave plays on whoever is talking.",
  description:
    "Join and your orb springs in beside the others while they shuffle over to make room; leave and the room closes up again. Once you're in, a sound wave moves between speakers, and mute keeps it off you.",
  category: "Social",
  tags: ["voice", "avatars", "layout animation", "framer-motion"],
  author: { name: "bencho.dev", url: "https://bencho.dev" },
  dependencies: ["framer-motion", "@phosphor-icons/react", "@outpacelabs/avatars"],
  added: "2026-12-18",
  Component: Huddle,
  source: [
    { file: "Huddle.tsx", code: tsx },
    { file: "huddle.css", code: css },
  ],
};

export default entry;
