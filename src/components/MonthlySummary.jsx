import { useFinance } from '../context/FinanceContext';
import { formatCurrency } from '../utils/format';

export default function MonthlySummary() {
  const { salary, totalBills, totalExpensesThisMonth, remaining } = useFinance();
  const savings = Math.max(0, remaining);
  const percentSaved = salary > 0 ? Math.round((savings / salary) * 100) : 0;
  const monthName = new Date().toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });

  const rows = [
    { label: 'Salary', value: salary },
    { label: 'Bills', value: totalBills },
    { label: 'Expenses', value: totalExpensesThisMonth },
    { label: 'Savings', value: savings },
    { label: 'Remaining', value: remaining },
  ];

  return (
    <section className="card section-card">
      <div className="section-header">
        <h2>Monthly Summary</h2>
        <span className="summary-month">{monthName}</span>
      </div>

      <div className="summary-grid">
        {rows.map((row) => (
          <div className="summary-row" key={row.label}>
            <span>{row.label}</span>
            <span className={row.label === 'Remaining' && row.value < 0 ? 'stat-negative' : ''}>
              {formatCurrency(row.value)}
            </span>
          </div>
        ))}
        <div className="summary-row summary-percent">
          <span>Percentage Saved</span>
          <span>{percentSaved}%</span>
        </div>
      </div>
    </section>
  );
}
