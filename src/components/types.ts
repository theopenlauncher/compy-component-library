import type { ComponentType } from "react";

/** One component in the playground. Every folder in src/components exports one of these. */
export type PlaygroundEntry = {
  /** URL id: #/c/<slug> */
  slug: string;
  name: string;
  /** One line, shown in the list. */
  summary: string;
  /** A short paragraph, shown on the component's page. */
  description: string;
  category: string;
  tags: string[];
  /** Who made it. Always credited on the list and the component's page. */
  author: { name: string; url: string };
  /** npm packages the component needs beyond react. */
  dependencies: string[];
  /** Date it was added to the playground, YYYY-MM-DD. */
  added: string;
  Component: ComponentType;
  /** Files shown in the Source panel. */
  source: { file: string; code: string }[];
};
