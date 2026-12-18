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

export const components: PlaygroundEntry[] = [
  huddle,
  seek,
  stackedBars,
  like,
];

export const findComponent = (slug: string) => components.find((c) => c.slug === slug);

export type { PlaygroundEntry };
