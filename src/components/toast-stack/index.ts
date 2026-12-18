import type { PlaygroundEntry } from "../types";
import { ToastStack } from "./ToastStack";
import "./ToastStack.css";
import tsx from "./ToastStack.tsx?raw";
import css from "./ToastStack.css?raw";

const entry: PlaygroundEntry = {
  slug: "toast-stack",
  name: "Toast Stack",
  summary: "Three stacked toasts that fan out into a list on hover and refill from a pool when you dismiss one.",
  description:
    "The newest toast sits in front with two older ones tucked behind, a step smaller each. Point at the stack and it fans out into a list; move away and it gathers back. Every move — opening, closing, a toast leaving, a new one arriving — is the same spring to a new place, and dismissing one brings another in so there are always three. Retry on a failed payment turns that toast into a success in place.",
  category: "Feedback",
  tags: ["toast", "notification", "spring", "framer-motion"],
  author: { name: "bencho.dev", url: "https://bencho.dev/blocks/toast-stack" },
  dependencies: ["framer-motion", "lucide-react"],
  added: "2026-12-18",
  Component: ToastStack,
  source: [
    { file: "ToastStack.tsx", code: tsx },
    { file: "ToastStack.css", code: css },
  ],
};

export default entry;
