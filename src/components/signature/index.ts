import type { PlaygroundEntry } from "../types";
import { Signature } from "./Signature";
import "./Signature.css";
import tsx from "./Signature.tsx?raw";
import css from "./Signature.css?raw";

const entry: PlaygroundEntry = {
  slug: "signature",
  name: "Signature Pad",
  summary: "A signature pad whose ink thins with speed, folds into a Signed pill, and rewinds stroke by stroke on Clear.",
  description:
    "Sign on the line and the ink behaves like a nib — thin when the pen moves fast, pooling when it slows. Pause after your last stroke and the whole pad folds down into a small Signed pill; press it to sign again. Clear doesn't wipe: the signature un-draws itself, last point first. It's all SVG, so it stays crisp at any size.",
  category: "Inputs",
  tags: ["signature", "drawing", "svg", "form"],
  author: { name: "bencho.dev", url: "https://bencho.dev/blocks/signature" },
  dependencies: ["lucide-react"],
  added: "2026-12-18",
  Component: Signature,
  source: [
    { file: "Signature.tsx", code: tsx },
    { file: "Signature.css", code: css },
  ],
};

export default entry;
