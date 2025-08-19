import { useLeague } from "../context/LeagueProvider";

export default function LoneWolfPlanner() {
  const { state, actions } = useLeague();
  const { selectedHoles, loneWolfHoles, plan } = state;

  if (plan.loneWolves === 0) {
    return <p>No lone wolves expected for {plan.participants} participant(s).</p>;
  }

  return (
    <div style={{ marginTop: 12 }}>
      <p>
        Mark <strong>{plan.loneWolves}</strong> lone-wolf hole(s) among the selected holes:
      </p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
        {selectedHoles.map((hole) => {
          const checked = loneWolfHoles.includes(hole);
          return (
            <label key={hole} style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
              <input
                type="checkbox"
                checked={checked}
                onChange={() => actions.toggleLoneWolfHole(hole)}
              />
              LW {hole}
            </label>
          );
        })}
      </div>
    </div>
  );
}