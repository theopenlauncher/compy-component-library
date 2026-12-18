import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowCounterClockwise, ArrowLeft, ArrowRight, Check, Copy } from "@phosphor-icons/react";
import { components, type PlaygroundEntry } from "../components";
import { Credit } from "./Credit";
import { spotlight } from "../site/spotlight";
import { ease, rise, spring, stagger } from "../site/motion";

export function ComponentPage({ entry }: { entry: PlaygroundEntry }) {
  const [run, setRun] = useState(0);
  const [file, setFile] = useState(0);
  const [copied, setCopied] = useState<string | null>(null);
  const at = components.indexOf(entry);
  const prev = components[at - 1];
  const next = components[at + 1];
  const install = entry.dependencies.length ? `npm i ${entry.dependencies.join(" ")}` : null;
  const src = entry.source[file];
  const lines = src.code.replace(/\n$/, "").split("\n").length;

  const copy = async (what: string, text: string) => {
    /* the selection copy runs first, synchronously, while the click still
       counts as a user gesture; the async API is the fallback */
    let ok = legacyCopy(text);
    if (!ok) {
      try { await navigator.clipboard.writeText(text); ok = true; } catch { ok = false; }
    }
    if (!ok) return;
    setCopied(what);
    window.setTimeout(() => setCopied((c) => (c === what ? null : c)), 1600);
  };

  return (
    <motion.main className="detail" variants={stagger(0.08)} initial="hidden" animate="shown">
      <motion.a className="back" href="#/" variants={rise}>
        <ArrowLeft size={14} weight="bold" aria-hidden="true" /> All components
      </motion.a>

      <header className="detail-head">
        <motion.span className="row-cat" variants={rise}>
          <span className="row-num">{String(at + 1).padStart(2, "0")}</span> {entry.category}
        </motion.span>
        <motion.h1 variants={rise}>{entry.name}</motion.h1>
        <motion.p className="lede" variants={rise}>{entry.description}</motion.p>
        <motion.div variants={rise}><Credit author={entry.author} /></motion.div>
      </header>

      <motion.div className="stage stage-big" variants={rise} onPointerMove={spotlight}>
        <motion.button
          className="replay"
          type="button"
          onClick={() => setRun((n) => n + 1)}
          whileTap={{ scale: 0.92 }}
        >
          <motion.span
            key={run}
            initial={{ rotate: 0 }}
            animate={{ rotate: run ? -360 : 0 }}
            transition={{ duration: 0.6, ease }}
            style={{ display: "inline-flex" }}
          >
            <ArrowCounterClockwise size={13} weight="bold" aria-hidden="true" />
          </motion.span>
          Reset
        </motion.button>
        <entry.Component key={run} />
      </motion.div>

      <motion.section className="meta" variants={stagger(0.06)}>
        <motion.div className="meta-card" variants={rise} onPointerMove={spotlight}>
          <h3>Credits</h3>
          <p>
            Made by <a href={entry.author.url} target="_blank" rel="noreferrer">{entry.author.name}</a>.
            Added to the playground {entry.added}.
          </p>
        </motion.div>
        <motion.div className="meta-card" variants={rise} onPointerMove={spotlight}>
          <h3>Tags</h3>
          <ul className="tags">{entry.tags.map((t) => <li key={t}>{t}</li>)}</ul>
        </motion.div>
        <motion.div className="meta-card" variants={rise} onPointerMove={spotlight}>
          <h3>Install</h3>
          {install ? (
            <button className="cmd" type="button" onClick={() => copy("install", install)}>
              <code><span className="cmd-prompt">$</span> {install}</code>
              <CopyState done={copied === "install"} />
            </button>
          ) : (
            <p className="muted">Nothing beyond React.</p>
          )}
        </motion.div>
      </motion.section>

      <motion.section className="source" variants={rise}>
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
                {i === file && (
                  <motion.span className="tab-pill" layoutId="tab-pill" transition={spring} />
                )}
                <span className="tab-label">{s.file}</span>
              </button>
            ))}
          </div>
          <div className="source-tools">
            <span className="source-lines">{lines} lines</span>
            <button className="copy" type="button" onClick={() => copy(src.file, src.code)}>
              <CopyState done={copied === src.file} />
            </button>
          </div>
        </div>
        <AnimatePresence mode="wait" initial={false}>
          <motion.pre
            key={src.file}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.22, ease }}
          >
            <code>{src.code}</code>
          </motion.pre>
        </AnimatePresence>
      </motion.section>

      <motion.nav className="pager" variants={rise}>
        {prev ? (
          <a href={`#/c/${prev.slug}`} onPointerMove={spotlight}>
            <small>Previous</small>
            <span><ArrowLeft size={14} weight="bold" aria-hidden="true" /> {prev.name}</span>
          </a>
        ) : <span />}
        {next ? (
          <a href={`#/c/${next.slug}`} className="pager-next" onPointerMove={spotlight}>
            <small>Next</small>
            <span>{next.name} <ArrowRight size={14} weight="bold" aria-hidden="true" /></span>
          </a>
        ) : <span />}
      </motion.nav>
    </motion.main>
  );
}

function legacyCopy(text: string) {
  const t = document.createElement("textarea");
  t.value = text;
  t.setAttribute("readonly", "");
  t.style.cssText = "position:fixed;top:0;left:0;opacity:0;pointer-events:none";
  document.body.appendChild(t);
  t.select();
  let ok = false;
  try { ok = document.execCommand("copy"); } catch { ok = false; }
  t.remove();
  return ok;
}

function CopyState({ done }: { done: boolean }) {
  return (
    <span className="copy-state" aria-live="polite">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={done ? "done" : "idle"}
          initial={{ opacity: 0, y: 6, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -6, scale: 0.8 }}
          transition={{ duration: 0.18, ease }}
          data-done={done || undefined}
        >
          {done ? <Check size={13} weight="bold" aria-hidden="true" /> : <Copy size={13} weight="bold" aria-hidden="true" />}
          {done ? "Copied" : "Copy"}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
