import { useLeague } from "../context/LeagueProvider";

export default function PlayerList() {
  const { state, actions } = useLeague();
  const { players } = state;

  if (players.length === 0) return <p>No players yet.</p>;

  return (
    <ul>
      {players.map((p) => (
        <li key={p.id} style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span>{p.name}</span>
          <button onClick={() => actions.removePlayer(p.id)}>remove</button>
        </li>
      ))}
    </ul>
  );
}