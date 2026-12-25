import { GamesPage } from "./pages/GamesPage";

export function App() {
  return (
    <div className="app-shell">
      <header className="app-header">
        <h1 className="app-title">Zapisnik</h1>
      </header>
      <main className="app-main">
        <GamesPage />
      </main>
      <footer className="app-footer">
        Zapisnik nije zvanična aplikacija Evrolige.
      </footer>
    </div>
  );
}
