import { useState } from "react";
import { components, type PlaygroundEntry } from "../components";
import { Credit } from "./Credit";

export function ComponentPage({ entry }: { entry: PlaygroundEntry }) {
  const [run, setRun] = useState(0);
  const [file, setFile] = useState(0);
  const [copied, setCopied] = useState<string | null>(null);
  const at = components.indexOf(entry);
  const prev = components[at - 1];
  const next = components[at + 1];
  const install = entry.dependencies.length ? `npm i ${entry.dependencies.join(" ")}` : null;
  const src = entry.source[file];

  const copy = async (what: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(what);
      window.setTimeout(() => setCopied(null), 1400);
    } catch { /* clipboard blocked; nothing to do */ }
  };

  return (
    <main className="detail">
      <a className="back" href="#/">← All components</a>

      <header className="detail-head">
        <span className="row-cat">{String(at + 1).padStart(2, "0")} · {entry.category}</span>
        <h1>{entry.name}</h1>
        <p className="lede">{entry.description}</p>
        <Credit author={entry.author} />
      </header>

      <div className="stage stage-big">
        <button className="replay" type="button" onClick={() => setRun((n) => n + 1)}>Reset</button>
        <entry.Component key={run} />
      </div>

      <section className="meta">
        <div>
          <h3>Credits</h3>
          <p>
            Made by <a href={entry.author.url} target="_blank" rel="noreferrer">{entry.author.name}</a>.
            Added to the playground {entry.added}.
          </p>
        </div>
        <div>
          <h3>Tags</h3>
          <ul className="tags">{entry.tags.map((t) => <li key={t}>{t}</li>)}</ul>
        </div>
        <div>
          <h3>Install</h3>
          {install ? (
            <button className="cmd" type="button" onClick={() => copy("install", install)}>
              <code>{install}</code>
              <span>{copied === "install" ? "Copied" : "Copy"}</span>
            </button>
          ) : (
            <p className="muted">Nothing beyond React.</p>
          )}
        </div>
      </section>

      <section className="source">
        <div className="source-bar">
          <div className="source-tabs" role="tablist">
            {entry.source.map((s, i) => (
              <button
                key={s.file}
                type="button"
                role="tab"
                aria-selected={i === file}
                onClick={() => setFile(i)}
              >
                {s.file}
              </button>
            ))}
          </div>
          <button className="copy" type="button" onClick={() => copy(src.file, src.code)}>
            {copied === src.file ? "Copied" : "Copy"}
          </button>
        </div>
        <pre><code>{src.code}</code></pre>
      </section>

      <nav className="pager">
        {prev ? <a href={`#/c/${prev.slug}`}>← {prev.name}</a> : <span />}
        {next ? <a href={`#/c/${next.slug}`}>{next.name} →</a> : <span />}
      </nav>
    </main>
  );
}
