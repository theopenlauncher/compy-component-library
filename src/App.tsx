import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { useHashRoute } from "./useHashRoute";
import { Landing } from "./pages/Landing";
import { ComponentPage } from "./pages/ComponentPage";
import { components, findComponent } from "./components";
import { DotField } from "./site/DotField";
import { ease } from "./site/motion";

export function App() {
  const route = useHashRoute();
  const match = route.match(/^\/c\/([\w-]+)/);
  const entry = match ? findComponent(match[1]) : undefined;
  const key = match ? `c/${match[1]}` : "home";

  return (
    <MotionConfig reducedMotion="user">
      <DotField />
      <div className="site">
        <header className="top">
          <a className="mark" href="#/" aria-label="Compy — home">
            <span className="mark-glyph" aria-hidden="true"><i /><i /></span>
            compy
          </a>
          <nav className="top-nav">
            <a href="#/" data-active={!match || undefined}>
              Components <span className="top-count">{components.length}</span>
            </a>
            <a href="https://github.com/theopenlauncher/compy-component-library" target="_blank" rel="noreferrer">
              GitHub
            </a>
          </nav>
        </header>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={key}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.45, ease } }}
            exit={{ opacity: 0, y: -8, transition: { duration: 0.2, ease } }}
          >
            {match ? (entry ? <ComponentPage entry={entry} /> : <NotFound />) : <Landing />}
          </motion.div>
        </AnimatePresence>

        <footer className="foot">
          Every component here belongs to the person credited on it. Visit their sites.
        </footer>
      </div>
    </MotionConfig>
  );
}

function NotFound() {
  return (
    <main className="empty">
      <p>That component isn't in the playground.</p>
      <a className="open" href="#/">Back to the list</a>
    </main>
  );
}
