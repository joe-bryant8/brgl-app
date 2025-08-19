import { TOTAL_HOLES } from "../lib/constants";
import { useLeague } from "../context/LeagueProvider";

export default function HolePicker() {
  const { state, actions } = useLeague();
  const { selectedHoles, plan } = state;

  return (
    <div>
      <p>
        Select starting holes: need <strong>{plan.holesNeeded}</strong> hole(s).
      </p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
        {Array.from({ length: TOTAL_HOLES }, (_, i) => i + 1).map((hole) => {
          const checked = selectedHoles.includes(hole);
          return (
            <label key={hole} style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
              <input
                type="checkbox"
                checked={checked}
                onChange={() => actions.toggleSelectedHole(hole)}
              />
              {hole}
            </label>
          );
        })}
      </div>
      <button onClick={actions.resetSelections} style={{ marginTop: 8 }}>
        Clear hole selections
      </button>
    </div>
  );
}