import { useMemo, useState } from "react";
import { components, type PlaygroundEntry } from "../components";
import { Seek } from "../components/seek/Seek";
import { Credit } from "./Credit";

const haystack = (c: PlaygroundEntry) =>
  [c.name, c.summary, c.category, c.author.name, ...c.tags].join(" ").toLowerCase();

export function Landing() {
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const shown = useMemo(
    () => (q ? components.filter((c) => q.split(/\s+/).every((w) => haystack(c).includes(w))) : components),
    [q],
  );

  return (
    <main>
      <section className="hero">
        <p className="eyebrow">{components.length} components, hand-picked</p>
        <h1>React components worth keeping.</h1>
        <p className="lede">
          A running collection of the best interactive components I've come across — each one live,
          with its source, and credited to the person who made it.
        </p>
        <div className="hero-search">
          <Seek onValueChange={setQuery} placeholder="Search components" />
        </div>
      </section>

      <div className="list-head">
        <span>{q ? `${shown.length} of ${components.length}` : "All components"}</span>
        <span className="list-head-hint">Every preview is live — try it</span>
      </div>

      {shown.length === 0 ? (
        <div className="empty">
          <p>Nothing matches “{query.trim()}”.</p>
          <p className="muted">Try a name, a tag like “spring”, or an author.</p>
        </div>
      ) : (
        <ol className="list">
          {shown.map((c) => (
            <li key={c.slug} className="row">
              <span className="row-num">{String(components.indexOf(c) + 1).padStart(2, "0")}</span>
              <div className="row-text">
                <span className="row-cat">{c.category}</span>
                <h2><a href={`#/c/${c.slug}`}>{c.name}</a></h2>
                <p>{c.summary}</p>
                <ul className="tags">
                  {c.tags.map((t) => <li key={t}>{t}</li>)}
                </ul>
                <div className="row-foot">
                  <Credit author={c.author} />
                  <a className="open" href={`#/c/${c.slug}`}>Open <span aria-hidden="true">→</span></a>
                </div>
              </div>
              <div className="stage">
                <c.Component />
              </div>
            </li>
          ))}
        </ol>
      )}
    </main>
  );
}
