import { useFinance } from "../context/FinanceContext";
import { formatCurrency } from "../utils/format";

export default function SpendingOverview() {
  const { expenses } = useFinance();

  const categoryTotals = expenses.reduce((acc, expense) => {
    const category = expense.category || "Others";
    acc[category] = (acc[category] || 0) + Number(expense.amount || 0);
    return acc;
  }, {});

  const categories = Object.entries(categoryTotals);

  return (
    <section className="card section-card">
      <h2>📈 Spending Overview</h2>

      {categories.length === 0 ? (
        <p style={{ color: "#888", marginTop: "16px" }}>
          No expenses recorded yet.
        </p>
      ) : (
        categories.map(([category, amount]) => (
          <div
            key={category}
            style={{
              display: "flex",
              justifyContent: "space-between",
              padding: "10px 0",
              borderBottom: "1px solid #eee",
            }}
          >
            <span>{category}</span>
            <strong>{formatCurrency(amount)}</strong>
          </div>
        ))
      )}
    </section>
  );
}