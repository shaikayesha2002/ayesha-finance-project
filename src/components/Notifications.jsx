import { useMemo } from 'react';
import { useFinance } from '../context/FinanceContext';

export default function Notifications() {
  const { bills, remaining, salary, goals, totalExpensesThisMonth } = useFinance();

  const notifications = useMemo(() => {
    const list = [];
    const now = new Date();
    const dayOfMonth = now.getDate();
    const daysInMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
    const monthProgress = dayOfMonth / daysInMonth;

    // Bills due within the next 5 days (only bills that have a dueDate set)
    bills.forEach((bill) => {
      if (!bill.dueDate) return;
      const diff = bill.dueDate - dayOfMonth;
      if (diff >= 0 && diff <= 5) {
        const when = diff === 0 ? 'today' : `in ${diff} day${diff > 1 ? 's' : ''}`;
        list.push({ type: 'warning', text: `${bill.name} is due ${when}.` });
      }
    });

    // Overspending: expenses already past half of salary
    if (salary > 0 && totalExpensesThisMonth > salary * 0.5) {
      list.push({ type: 'danger', text: 'Expenses this month have crossed 50% of your salary.' });
    }

    // Negative remaining balance
    if (remaining < 0) {
      list.push({ type: 'danger', text: 'You have overspent this month — remaining balance is negative.' });
    }

    // Goals behind schedule for the current point in the month
    Object.values(goals).forEach((goal) => {
      const expected = goal.target * monthProgress;
      if (goal.saved < expected * 0.8) {
        list.push({ type: 'info', text: `${goal.name} is behind schedule for this month.` });
      }
    });

    return list;
  }, [bills, remaining, salary, goals, totalExpensesThisMonth]);

  if (notifications.length === 0) return null;

  return (
    <section className="notifications">
      {notifications.map((note, idx) => (
        <div className={`notification notification-${note.type}`} key={idx}>
          {note.text}
        </div>
      ))}
    </section>
  );
}
