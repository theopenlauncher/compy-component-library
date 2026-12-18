import type { PlaygroundEntry } from "../components";

export function Credit({ author }: { author: PlaygroundEntry["author"] }) {
  return (
    <a className="credit" href={author.url} target="_blank" rel="noreferrer">
      <span className="credit-avatar" aria-hidden="true">{author.name.slice(0, 1).toUpperCase()}</span>
      <span>by <strong>{author.name}</strong></span>
    </a>
  );
}
