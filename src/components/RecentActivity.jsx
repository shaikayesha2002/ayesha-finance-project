import { useState } from "react";
import { useFinance } from "../context/FinanceContext";

export default function RecentActivity() {
  const { activities } = useFinance();

  const [showAll, setShowAll] = useState(false);

  const visibleActivities = showAll
    ? activities
    : activities.slice(0, 3);

  return (
    <section className="card section-card">
      <h2>🕒 Recent Activity</h2>

      {activities.length === 0 ? (
        <p style={{ marginTop: 16, color: "#888" }}>
          No recent activity yet.
        </p>
      ) : (
        <>
          {visibleActivities.map((activity) => (
            <div
              key={activity.id}
              style={{
                padding: "12px 0",
                borderBottom: "1px solid #eee",
              }}
            >
              <strong>{activity.type}</strong>

              <div>{activity.title}</div>

              <small>
                ₹{activity.amount} • {activity.date}
              </small>
            </div>
          ))}

          {activities.length > 3 && (
            <button
              onClick={() => setShowAll(!showAll)}
              style={{
                marginTop: "15px",
                background: "none",
                border: "none",
                color: "#2563eb",
                cursor: "pointer",
                fontWeight: "600",
              }}
            >
              {showAll ? "Show Less ▲" : "Show More ▼"}
            </button>
          )}
        </>
      )}
    </section>
  );
}