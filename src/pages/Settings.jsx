import { useState } from "react";
import { useFinance } from "../context/FinanceContext";

export default function Settings() {
 const {
  resetAllData,
  exportCSV,
  budgetMonth,
  closeMonth,
  budgetHistory,
} = useFinance();

const [openBudget, setOpenBudget] = useState(null);

  return (
    <section className="card section-card">
      <h2>⚙️ Settings</h2>

      <p style={{ marginBottom: "20px" }}>
        Manage your finance data.
      </p>

<h3 style={{ marginBottom: "15px" }}>📚 Budget History</h3>

{budgetHistory.length === 0 ? (
  <p>No budget history yet.</p>
) : (
  budgetHistory.map((budget) => (
    <div
      key={budget.id}
      className="card"
      style={{
        marginBottom: "15px",
        padding: "18px",
        cursor: "pointer",
      }}
      onClick={() =>
        setOpenBudget(
          openBudget === budget.id ? null : budget.id
        )
      }
    >
      <h4 style={{ margin: 0 }}>
        {openBudget === budget.id ? "▼" : "▶"}{" "}
        {budget.month} Budget
      </h4>

      {openBudget === budget.id && (
        <div style={{ marginTop: "15px" }}>
          <p>
            <strong>Salary:</strong> ₹{budget.salary}
          </p>

          <p>
            <strong>Total Bills:</strong> ₹
            {budget.bills.reduce(
              (sum, bill) => sum + Number(bill.amount),
              0
            )}
          </p>

          <p>
            <strong>Total Expenses:</strong> ₹
            {budget.expenses.reduce(
              (sum, expense) =>
                sum + Number(expense.amount),
              0
            )}
          </p>

          <p>
            <strong>Goal Contributions:</strong> ₹
            {budget.goalTransactions
              .filter(
                (txn) => txn.type === "Contribution"
              )
              .reduce(
                (sum, txn) =>
                  sum + Number(txn.amount),
                0
              )}
          </p>

          <p>
            <strong>Remaining:</strong> ₹
            {budget.remaining}
          </p>
        </div>
      )}
    </div>
  ))
)}

<div
  style={{
    display: "flex",
          gap: "15px",
          flexWrap: "wrap",
        }}
      >
        <button
          className="btn btn-danger"
          onClick={resetAllData}
        >
          Reset All Data
        </button>

        <button
          className="btn btn-primary"
          onClick={exportCSV}
        >
           Export CSV
        </button>
      </div>
    </section>
  );
}