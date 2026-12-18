import type { PointerEvent } from "react";

/** Writes the pointer's position inside the element to --mx / --my,
 *  which the stylesheet uses for a spotlight that follows the cursor. */
export function spotlight(e: PointerEvent<HTMLElement>) {
  const el = e.currentTarget;
  const b = el.getBoundingClientRect();
  el.style.setProperty("--mx", `${e.clientX - b.left}px`);
  el.style.setProperty("--my", `${e.clientY - b.top}px`);
}
