import { GamesPage } from "./pages/GamesPage";
import { Route, Routes } from "react-router-dom";
import { GamePage } from "./pages/GamePage";

export function App() {
  return (
    <div className="app-shell">
      <header className="app-header">
        <h1 className="app-title">Zapisnik</h1>
      </header>
      <main className="app-main">
        <Routes>
          <Route path="/" element={<GamesPage />} />
          <Route path="/games/:id" element={<GamePage />} />
        </Routes>
      </main>
      <footer className="app-footer">
        Zapisnik nije zvanična aplikacija Evrolige.
      </footer>
    </div>
  );
}
