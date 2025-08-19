import { useState } from "react";
import Setup from "./pages/Setup.jsx";
import Draw from "./pages/Draw.jsx";
import { LeagueProvider } from "./context/LeagueProvider.jsx";

export default function App() {
  const [page, setPage] = useState("setup"); // "setup" | "draw"

  return (
    <LeagueProvider>
      <div style={{ padding: 16 }}>
        <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
          <button onClick={() => setPage("setup")}>Setup</button>
          <button onClick={() => setPage("draw")}>Draw</button>
        </div>
        {page === "setup" ? <Setup /> : <Draw />}
      </div>
    </LeagueProvider>
  );
}