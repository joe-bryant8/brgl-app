import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { STORAGE_KEY } from "../lib/constants";
import { load, save } from "../lib/storage";
import { planForParticipants, validateHoleSelections } from "../lib/validation";

const LeagueContext = createContext(null);

function getInitial() {
  const saved = load(STORAGE_KEY) || {};
  return {
    players: saved.players ?? [],
    selectedHoles: saved.selectedHoles ?? [],
    loneWolfHoles: saved.loneWolfHoles ?? [],
    pairings: saved.pairings ?? null,
  };
}

export function LeagueProvider({ children }) {
  const initial = getInitial();

  const [players, setPlayers] = useState(initial.players);
  const [selectedHoles, setSelectedHoles] = useState(initial.selectedHoles);
  const [loneWolfHoles, setLoneWolfHoles] = useState(initial.loneWolfHoles);
  const [pairings, setPairings] = useState(initial.pairings);

  // Save whenever something changes
  useEffect(() => {
    save(STORAGE_KEY, { players, selectedHoles, loneWolfHoles, pairings });
  }, [players, selectedHoles, loneWolfHoles, pairings]);

  // Validation
  const plan = useMemo(() => planForParticipants(players.length), [players.length]);
  const selectionValidation = useMemo(
    () => validateHoleSelections(selectedHoles, loneWolfHoles, plan),
    [selectedHoles, loneWolfHoles, plan]
  );

  // Actions
  const addPlayer = (name) => {
    const trimmed = String(name || "").trim();
    if (!trimmed) return;
    const exists = players.some((p) => p.name.toLowerCase() === trimmed.toLowerCase());
    if (exists) return;
    setPlayers((ps) => [...ps, { id: crypto.randomUUID(), name: trimmed }]);
  };
  const removePlayer = (id) => setPlayers((ps) => ps.filter((p) => p.id !== id));
  const clearPlayers = () => setPlayers([]);

  const toggleSelectedHole = (hole) => {
    setSelectedHoles((prev) =>
      prev.includes(hole) ? prev.filter((h) => h !== hole) : [...prev, hole]
    );
    // If you unselect a hole that's marked as lone wolf, remove it from lone wolf
    setLoneWolfHoles((prev) => (prev.includes(hole) ? prev.filter((h) => h !== hole) : prev));
  };

  const toggleLoneWolfHole = (hole) => {
    if (!selectedHoles.includes(hole)) return;
    setLoneWolfHoles((prev) =>
      prev.includes(hole) ? prev.filter((h) => h !== hole) : [...prev, hole]
    );
  };

  const resetSelections = () => {
    setSelectedHoles([]);
    setLoneWolfHoles([]);
  };

  const clearAll = () => {
    setPlayers([]);
    setSelectedHoles([]);
    setLoneWolfHoles([]);
    setPairings(null);
  };

  const value = useMemo(
    () => ({
      state: { players, selectedHoles, loneWolfHoles, pairings, plan, selectionValidation },
      actions: {
        addPlayer,
        removePlayer,
        clearPlayers,
        toggleSelectedHole,
        toggleLoneWolfHole,
        resetSelections,
        clearAll,
        setPairings,
      },
    }),
    [players, selectedHoles, loneWolfHoles, pairings, plan, selectionValidation]
  );

  return <LeagueContext.Provider value={value}>{children}</LeagueContext.Provider>;
}

export function useLeague() {
  const ctx = useContext(LeagueContext);
  if (!ctx) throw new Error("useLeague must be used within LeagueProvider");
  return ctx;
}
