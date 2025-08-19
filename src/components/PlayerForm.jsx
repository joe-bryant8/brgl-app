import { useState } from "react";
import { useLeague } from "../context/LeagueProvider";

export default function PlayerForm() {
  const { actions } = useLeague();
  const [name, setName] = useState("");

  const onAdd = (e) => {
    e.preventDefault();
    actions.addPlayer(name);
    setName("");
  };

  return (
    <form onSubmit={onAdd} style={{ display: "flex", gap: 8, marginBottom: 8 }}>
      <input
        placeholder="Player name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button type="submit">Add</button>
    </form>
  );
}