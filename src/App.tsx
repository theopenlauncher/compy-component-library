import { useHashRoute } from "./useHashRoute";
import { Landing } from "./pages/Landing";
import { ComponentPage } from "./pages/ComponentPage";
import { findComponent } from "./components";

export function App() {
  const route = useHashRoute();
  const match = route.match(/^\/c\/([\w-]+)/);
  const entry = match ? findComponent(match[1]) : undefined;

  return (
    <div className="site">
      <header className="top">
        <a className="mark" href="#/">
          <span className="mark-dot" aria-hidden="true" />
          playground
        </a>
        <nav className="top-nav">
          <a href="#/">Components</a>
        </nav>
      </header>
      {match ? (entry ? <ComponentPage entry={entry} /> : <NotFound />) : <Landing />}
      <footer className="foot">
        Every component here belongs to the person credited on it. Visit their sites.
      </footer>
    </div>
  );
}

function NotFound() {
  return (
    <main className="empty">
      <p>That component isn't in the playground.</p>
      <a href="#/">Back to the list</a>
    </main>
  );
}
