import type { PlaygroundEntry } from "../types";
import { Swap } from "./Swap";
import "./Swap.css";
import tsx from "./Swap.tsx?raw";
import css from "./Swap.css?raw";

const entry: PlaygroundEntry = {
  slug: "asset-swap",
  name: "Asset Swap",
  summary: "A two-slab token swap whose arrow keeps turning, and whose slab grows into the coin picker.",
  description:
    "Two slabs, each with a coin and an amount, and an arrow on the seam. Press the arrow and it turns another half-turn, flipping which slab says You pay and which says You receive while the coins stay put. Press a coin and its slab grows to cover the whole block and loads the coin list inside itself; pick one and it shrinks back. Picking the coin on the other side swaps the two.",
  category: "Finance",
  tags: ["swap", "crypto", "picker", "framer-motion"],
  author: { name: "bencho.dev", url: "https://bencho.dev/blocks/asset-swap" },
  dependencies: ["framer-motion", "lucide-react"],
  added: "2026-12-18",
  Component: Swap,
  source: [
    { file: "Swap.tsx", code: tsx },
    { file: "Swap.css", code: css },
  ],
};

export default entry;
