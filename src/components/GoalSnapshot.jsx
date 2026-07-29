import { useFinance } from "../context/FinanceContext";

export default function GoalSnapshot() {
  const { goals } = useFinance();

  return (
    <section className="card section-card">
      <h2>🎯 Goal Snapshot</h2>

      {Object.values(goals).map((goal) => {
        const progress =
          goal.target > 0
            ? Math.min(
                100,
                Math.round((goal.saved / goal.target) * 100)
              )
            : 0;

        return (
          <div key={goal.name} style={{ marginTop: 18 }}>
            <strong>{goal.name}</strong>

            <div
              style={{
                background: "#ececec",
                height: 8,
                borderRadius: 999,
                marginTop: 8,
              }}
            >
              <div
                style={{
                  width: `${progress}%`,
                  height: "100%",
                  background: "#2f7d73",
                  borderRadius: 999,
                }}
              />
            </div>

            <small>{progress}%</small>
          </div>
        );
      })}
    </section>
  );
}