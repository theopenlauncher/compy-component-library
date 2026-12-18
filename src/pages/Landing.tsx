import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "@phosphor-icons/react";
import { components, type PlaygroundEntry } from "../components";
import { Seek } from "../components/seek/Seek";
import { Credit } from "./Credit";
import { spotlight } from "../site/spotlight";
import { ease, rise, spring, stagger } from "../site/motion";

const haystack = (c: PlaygroundEntry) =>
  [c.name, c.summary, c.category, c.author.name, ...c.tags].join(" ").toLowerCase();

const HEADLINE = ["React", "components", "worth", "keeping."];

export function Landing() {
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const shown = useMemo(
    () => (q ? components.filter((c) => q.split(/\s+/).every((w) => haystack(c).includes(w))) : components),
    [q],
  );

  return (
    <main>
      <motion.section className="hero" variants={stagger(0.08, 0.05)} initial="hidden" animate="shown">
        <motion.p className="eyebrow" variants={rise}>
          <span className="pulse" aria-hidden="true" />
          {components.length} components, hand-picked
        </motion.p>
        <h1 aria-label={HEADLINE.join(" ")}>
          {HEADLINE.map((word, i) => (
            <motion.span key={i} className="word" variants={rise} aria-hidden="true">
              {word}
            </motion.span>
          ))}
        </h1>
        <motion.p className="lede" variants={rise}>
          A running collection of the best interactive components I've come across — each one live,
          with its source, and credited to the person who made it.
        </motion.p>
        <motion.div className="hero-search" variants={rise}>
          <Seek onValueChange={setQuery} placeholder="Search components" />
          <span className="hint">Press to search · <kbd>Esc</kbd> to clear</span>
        </motion.div>
      </motion.section>

      <motion.div
        className="list-head"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, transition: { delay: 0.5, duration: 0.6 } }}
      >
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={q ? `n${shown.length}` : "all"}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease }}
          >
            {q ? `${shown.length} of ${components.length} components` : "All components"}
          </motion.span>
        </AnimatePresence>
        <span className="list-head-hint">Every preview is live — try it</span>
      </motion.div>

      <ol className="list">
        <AnimatePresence mode="popLayout" initial={true}>
          {shown.map((c, i) => (
            <motion.li
              key={c.slug}
              layout
              className="row"
              onPointerMove={spotlight}
              initial={{ opacity: 0, y: 28, scale: 0.98 }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
                transition: { duration: 0.6, ease, delay: q ? 0 : 0.45 + i * 0.1 },
              }}
              exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.18 } }}
              transition={spring}
            >
              <div className="row-text">
                <div className="row-top">
                  <span className="row-num">{String(components.indexOf(c) + 1).padStart(2, "0")}</span>
                  <span className="row-cat">{c.category}</span>
                </div>
                <h2><a href={`#/c/${c.slug}`}>{c.name}</a></h2>
                <p>{c.summary}</p>
                <ul className="tags">
                  {c.tags.map((t) => <li key={t}>{t}</li>)}
                </ul>
                <div className="row-foot">
                  <Credit author={c.author} />
                  <a className="open" href={`#/c/${c.slug}`}>
                    Open <ArrowRight size={14} weight="bold" aria-hidden="true" />
                  </a>
                </div>
              </div>
              <div className="stage">
                <c.Component />
              </div>
            </motion.li>
          ))}
        </AnimatePresence>
      </ol>

      <AnimatePresence>
        {shown.length === 0 && (
          <motion.div
            className="empty"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease }}
          >
            <p>Nothing matches “{query.trim()}”.</p>
            <p className="muted">Try a name, a tag like “spring”, or an author.</p>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
