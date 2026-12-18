import type { PlaygroundEntry } from "../types";
import { VoiceNote } from "./VoiceNote";
import "./VoiceNote.css";
import tsx from "./VoiceNote.tsx?raw";
import css from "./VoiceNote.css?raw";

const entry: PlaygroundEntry = {
  slug: "voice-note",
  name: "Voice Note",
  summary: "Hold to record a voice note, slide left to bin it, then play and scrub through its bars.",
  description:
    "Hold the pill and it opens into a bar while a speech-shaped level rises in as bars, newest on the right. Let go and it becomes a clip you can play — the bars light as the playhead passes — or scrub by dragging across them. Slide left while holding to throw it away and the bars collapse. Nothing actually records: the level is simulated, so it never asks for a microphone.",
  category: "Inputs",
  tags: ["audio", "hold", "scrub", "gesture"],
  author: { name: "bencho.dev", url: "https://bencho.dev/blocks/voice-note" },
  dependencies: ["lucide-react"],
  added: "2026-12-18",
  Component: VoiceNote,
  source: [
    { file: "VoiceNote.tsx", code: tsx },
    { file: "VoiceNote.css", code: css },
  ],
};

export default entry;
