import type { PlaygroundEntry } from "../types";
import { Create } from "./Create";
import "./Create.css";
import tsx from "./Create.tsx?raw";
import css from "./Create.css?raw";

const entry: PlaygroundEntry = {
  slug: "liq-create",
  name: "Create Menu",
  summary: "A Create pill that melts open into a menu of options, built on a gooey metaball filter.",
  description:
    "A small Create pill that, when pressed, flows open into a panel of choices — document, spreadsheet, board, folder — as if the pill were liquid. The blobs sit on an opaque layer under a goo filter so they merge as they move, while the labels ride on a separate unfiltered layer so the type stays sharp.",
  category: "Navigation",
  tags: ["menu", "goo", "metaball", "framer-motion"],
  author: { name: "bencho.dev", url: "https://bencho.dev/blocks/liq-create" },
  dependencies: ["framer-motion", "lucide-react"],
  added: "2026-12-18",
  Component: Create,
  source: [
    { file: "Create.tsx", code: tsx },
    { file: "Create.css", code: css },
  ],
};

export default entry;
