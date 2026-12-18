import type { PlaygroundEntry } from "../types";
import { Otp } from "./Otp";
import "./Otp.css";
import tsx from "./Otp.tsx?raw";
import css from "./Otp.css?raw";

const entry: PlaygroundEntry = {
  slug: "one-time-code",
  name: "One-Time Code",
  summary: "A code input whose cells fuse into one capsule on a right code and shiver empty on a wrong one.",
  description:
    "A row of cells with a caret, backed by one invisible input so paste, autofill and screen readers all work. Digits rise into their cells. A right code slides the cells together under a goo filter until they melt into a single capsule that confirms it; a wrong one sends a shiver down the row and drains the digits. A control picks whether the demo accepts or rejects.",
  category: "Inputs",
  tags: ["otp", "input", "goo", "verification"],
  author: { name: "bencho.dev", url: "https://bencho.dev/blocks/one-time-code" },
  dependencies: ["lucide-react"],
  added: "2026-12-18",
  Component: Otp,
  source: [
    { file: "Otp.tsx", code: tsx },
    { file: "Otp.css", code: css },
  ],
};

export default entry;
