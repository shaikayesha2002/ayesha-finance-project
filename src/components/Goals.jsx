import { useState } from "react";
import { useFinance } from "../context/FinanceContext";
import { formatCurrency } from "../utils/format";

export default function Goals() {
  const {
    goals,
    addGoal,
    deleteGoal,
    contributeToGoal,
    withdrawFromGoal,
    updateGoal,
    goalTransactions,
  } = useFinance();

  const [activeKey, setActiveKey] = useState(null);
  const [mode, setMode] = useState("add");
  const [amount, setAmount] = useState("");

  const [editingKey, setEditingKey] = useState(null);
  const [historyGoal, setHistoryGoal] = useState(null);

  const [showNewGoal, setShowNewGoal] = useState(false);

  const [editData, setEditData] = useState({
    name: "",
    target: "",
    deadline: "",
  });

  const [newGoal, setNewGoal] = useState({
    name: "",
    target: "",
    deadline: "",
  });

  const openAction = (key, action) => {
    setActiveKey(key);
    setMode(action);
    setAmount("");
  };

  const submit = (key) => {
    const value = Number(amount);

    if (!value || value <= 0) return;

    if (mode === "add") {
      contributeToGoal(key, value);
    } else {
      withdrawFromGoal(key, value);
    }

    setActiveKey(null);
    setAmount("");
  };

  const openEdit = (key) => {
    setEditingKey(key);

    setEditData({
      name: goals[key].name,
      target: goals[key].target,
      deadline: goals[key].deadline,
    });
  };

  const saveGoal = (key) => {
    updateGoal(key, {
      name: editData.name,
      target: Number(editData.target),
      deadline: editData.deadline,
    });

    setEditingKey(null);
  };

  const createGoal = () => {
    if (!newGoal.name.trim()) return;

    addGoal(newGoal);

    setNewGoal({
      name: "",
      target: "",
      deadline: "",
    });

    setShowNewGoal(false);
  };

  return (
    <section className="card section-card">
      <div className="section-header">
        <h2>Goals</h2>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "flex-end",
          marginTop: "15px",
          marginBottom: "15px",
        }}
      >
        <button
          className="btn btn-primary"
          onClick={() => setShowNewGoal(true)}
        >
          + New Goal
        </button>
      </div>

      {showNewGoal && (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "10px",
            marginBottom: "20px",
          }}
        >
          <input
            placeholder="Goal Name"
            value={newGoal.name}
            onChange={(e) =>
              setNewGoal({
                ...newGoal,
                name: e.target.value,
              })
            }
          />

          <input
            type="number"
            placeholder="Target Amount"
            value={newGoal.target}
            onChange={(e) =>
              setNewGoal({
                ...newGoal,
                target: e.target.value,
              })
            }
          />

          <input
            placeholder="Deadline"
            value={newGoal.deadline}
            onChange={(e) =>
              setNewGoal({
                ...newGoal,
                deadline: e.target.value,
              })
            }
          />

          <div style={{ display: "flex", gap: "10px" }}>
            <button
              className="btn btn-primary"
              onClick={createGoal}
            >
              Create Goal
            </button>

            <button
              className="btn btn-ghost"
              onClick={() => setShowNewGoal(false)}
            >
              Cancel
            </button>
          </div>
        </div>
      )}


<div className="goals-grid">
  {Object.entries(goals).map(([key, goal]) => {
    const pct =
      goal.target > 0
        ? Math.min(
            100,
            Math.round((goal.saved / goal.target) * 100)
          )
        : 0;

    return (
      <div className="goal-card" key={key}>
        <div className="goal-header">
          <div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                flexWrap: "wrap",
              }}
            >
              <h3>{goal.name}</h3>

              {goal.saved >= goal.target &&
                goal.target > 0 && (
                  <span
                    style={{
                      background: "#22c55e",
                      color: "#fff",
                      padding: "4px 10px",
                      borderRadius: "999px",
                      fontSize: "12px",
                      fontWeight: "600",
                    }}
                  >
                    🎉 Completed
                  </span>
                )}
            </div>

            {goal.deadline && (
              <span className="goal-deadline">
                by {goal.deadline}
              </span>
            )}
          </div>

          <div
            style={{
              display: "flex",
              gap: "8px",
            }}
          >
            <button
              className="btn btn-outline btn-small"
              onClick={() => openEdit(key)}
            >
              Edit
            </button>

            <button
              className="btn btn-outline btn-small"
              onClick={() => {
                if (
                  window.confirm(
                    "Delete this goal?"
                  )
                ) {
                  deleteGoal(key);
                }
              }}
            >
              Delete
            </button>
          </div>
        </div>

        {editingKey === key && (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "10px",
              marginBottom: "15px",
            }}
          >
            <input
              value={editData.name}
              placeholder="Goal Name"
              onChange={(e) =>
                setEditData({
                  ...editData,
                  name: e.target.value,
                })
              }
            />

            <input
              type="number"
              value={editData.target}
              placeholder="Target Amount"
              onChange={(e) =>
                setEditData({
                  ...editData,
                  target: e.target.value,
                })
              }
            />

            <input
              value={editData.deadline}
              placeholder="Deadline"
              onChange={(e) =>
                setEditData({
                  ...editData,
                  deadline: e.target.value,
                })
              }
            />

            <div
              style={{
                display: "flex",
                gap: "10px",
              }}
            >
              <button
                className="btn btn-primary btn-small"
                onClick={() => saveGoal(key)}
              >
                Save
              </button>

              <button
                className="btn btn-ghost btn-small"
                onClick={() =>
                  setEditingKey(null)
                }
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        <div className="progress-track">
          <div
            className="progress-fill"
            style={{
              width: `${pct}%`,
              background:
                goal.saved >= goal.target &&
                goal.target > 0
                  ? "#22c55e"
                  : "#3b82f6",
            }}
          />
        </div>

        <div className="goal-meta">
          <span>
            {goal.target > 0
              ? `${formatCurrency(
                  goal.saved
                )} of ${formatCurrency(
                  goal.target
                )}`
              : "Target not set"}
          </span>

          <span className="goal-percent">
            {goal.target > 0
              ? `${pct}%`
              : ""}
          </span>
        </div>

              {activeKey === key ? (
  <div className="goal-contribute-row">
    <input
      type="number"
      placeholder="Amount"
      min="0"
      value={amount}
      onChange={(e) => setAmount(e.target.value)}
      autoFocus
    />

    <button
      className="btn btn-primary btn-small"
      onClick={() => submit(key)}
    >
      {mode === "add" ? "Add" : "Withdraw"}
    </button>

    <button
      className="btn btn-ghost btn-small"
      onClick={() => {
        setActiveKey(null);
        setAmount("");
      }}
    >
      Cancel
    </button>
  </div>
) : (
  <div
    style={{
      display: "flex",
      gap: "10px",
      marginTop: "10px",
      flexWrap: "wrap",
    }}
  >
    <button
      className="btn btn-secondary btn-small"
      onClick={() => openAction(key, "add")}
    >
      Add Contribution
    </button>

    <button
      className="btn btn-outline btn-small"
      onClick={() => openAction(key, "withdraw")}
    >
      Withdraw
    </button>

    <button
      className="btn btn-ghost btn-small"
      onClick={() =>
        setHistoryGoal(
          historyGoal === key ? null : key
        )
      }
    >
      {historyGoal === key
        ? "Hide History"
        : "History"}
    </button>
  </div>
)}

{historyGoal === key && (
  <div
    style={{
      marginTop: "15px",
      padding: "12px",
      borderTop: "1px solid #e5e7eb",
      background: "#fafafa",
      borderRadius: "8px",
    }}
  >
    <h4 style={{ marginBottom: "10px" }}>
      📜 History
    </h4>

    {goalTransactions
      .filter((txn) => txn.goal === key)
      .map((txn) => (
        <div
          key={txn.id}
          style={{
            display: "flex",
            justifyContent: "space-between",
            padding: "8px 0",
            borderBottom:
              "1px solid #f1f5f9",
          }}
        >
          <span>{txn.date}</span>

          <span
            style={{
              color:
                txn.type ===
                "Contribution"
                  ? "#22c55e"
                  : "#ef4444",
              fontWeight: "600",
            }}
          >
            {txn.type ===
            "Contribution"
              ? "+"
              : "-"}
            {formatCurrency(txn.amount)}
          </span>
        </div>
      ))}

    {goalTransactions.filter(
      (txn) => txn.goal === key
    ).length === 0 && (
      <p
        style={{
          color: "#888",
          marginTop: "10px",
        }}
      >
        No transactions yet.
      </p>
    )}
  </div>
)}
      </div>
    );
  })}
</div>
    </section>
  );
}