import type { PlaygroundEntry } from "../components";

export function Credit({ author }: { author: PlaygroundEntry["author"] }) {
  return (
    <a className="credit" href={author.url} target="_blank" rel="noreferrer">
      by <strong>{author.name}</strong>
      <span aria-hidden="true"> ↗</span>
    </a>
  );
}
