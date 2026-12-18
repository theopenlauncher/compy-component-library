/* ══ The index ═════════════════════════════════════════════
   Every component in the playground, in the order the list shows them.

   To add one:
     1. make a folder:      src/components/<slug>/
     2. put the component and its CSS in it
     3. add an index.ts(x) there exporting a PlaygroundEntry (copy huddle/index.ts)
     4. import it below and add it to the array          */

import type { PlaygroundEntry } from "./types";
import huddle from "./huddle";
import seek from "./seek";
import stackedBars from "./stacked-bars";
import like from "./like";
import slingshot from "./slingshot";
import contextMeter from "./context-meter";
import toastStack from "./toast-stack";
import emojiReactions from "./emoji-reactions";
import voiceNote from "./voice-note";
import signature from "./signature";
import assetSwap from "./asset-swap";
import oneTimeCode from "./one-time-code";
import slideConfirm from "./slide-confirm";
import imageCompare from "./image-compare";
import generate from "./generate";
import liqCreate from "./liq-create";
import dock from "./dock";

export const components: PlaygroundEntry[] = [
  huddle,
  seek,
  stackedBars,
  like,
  slingshot,
  contextMeter,
  toastStack,
  emojiReactions,
  voiceNote,
  signature,
  assetSwap,
  oneTimeCode,
  slideConfirm,
  imageCompare,
  generate,
  liqCreate,
  dock,
];

export const findComponent = (slug: string) => components.find((c) => c.slug === slug);

export type { PlaygroundEntry };
