import PlayerForm from "../components/PlayerForm";
import PlayerList from "../components/PlayerList";
import HolePicker from "../components/HolePicker";
import LoneWolfPlanner from "../components/LoneWolfPlanner";
import { useLeague } from "../context/LeagueProvider";

export default function Setup() {
  const { state } = useLeague();
  const { players, plan, selectionValidation } = state;
  const { breakdown } = plan;

  return (
    <div>
      <h2>Setup</h2>

      <section>
        <h3>Players</h3>
        <PlayerForm />
        <PlayerList />
        <p>
          Participants: <strong>{players.length}</strong>
        </p>
      </section>

      <section style={{ marginTop: 12 }}>
        <h3>Plan</h3>
        <ul>
          <li>Cards (starting holes needed): <strong>{plan.cards}</strong></li>
          <li>Lone wolves: <strong>{plan.loneWolves}</strong></li>
          <li>Breakdown: {breakdown.k5}×5, {breakdown.k4}×4, {breakdown.k3}×3</li>
        </ul>
      </section>

      <section style={{ marginTop: 12 }}>
        <h3>Starting Holes</h3>
        <HolePicker />
      </section>

      <section style={{ marginTop: 12 }}>
        <h3>Lone Wolf Holes</h3>
        <LoneWolfPlanner />
      </section>

      <section style={{ marginTop: 12 }}>
        <h3>Selection Status</h3>
        {selectionValidation.valid ? (
          <p>Selections look good.</p>
        ) : (
          <ul>
            {selectionValidation.errors.map((e, i) => (
              <li key={i}>{e}</li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}