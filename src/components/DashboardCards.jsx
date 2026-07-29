import { useFinance } from '../context/FinanceContext';
import { formatCurrency } from '../utils/format';

export default function DashboardCards() {
 const {
  salary,
  totalBills,
  totalExpensesThisMonth,
  remaining,
  goals,
} = useFinance();
const goalList = Object.values(goals);

const totalSaved = goalList.reduce(
  (sum, goal) => sum + Number(goal.saved || 0),
  0
);

const totalTarget = goalList.reduce(
  (sum, goal) => sum + Number(goal.target || 0),
  0
);

const activeGoals = goalList.filter(
  (goal) => goal.target > 0 && goal.saved < goal.target
).length;

const completedGoals = goalList.filter(
  (goal) => goal.target > 0 && goal.saved >= goal.target
).length;

const overallProgress =
  totalTarget > 0
    ? Math.round((totalSaved / totalTarget) * 100)
    : 0;

  const cards = [
  { label: "Monthly Salary", value: salary, tone: "neutral" },

  {
    label: "Remaining Amount",
    value: remaining,
    tone: remaining < 0 ? "negative" : "positive",
  },

  {
    label: "Expenses This Month",
    value: totalExpensesThisMonth,
    tone: "neutral",
  },

  {
    label: "Monthly Bills",
    value: totalBills,
    tone: "neutral",
  },

  {
    label: "💰 Total Saved",
    value: totalSaved,
    tone: "positive",
  },

  {
    label: "🎯 Active Goals",
    value: activeGoals,
    isCount: true,
  },

  {
    label: "🏆 Completed Goals",
    value: completedGoals,
    isCount: true,
  },

  {
    label: "📈 Overall Progress",
    value: overallProgress,
    suffix: "%",
    isCount: true,
  },
];

  return (
    <div className="cards-grid">
      {cards.map((card) => (
        <div className="card stat-card" key={card.label}>
          <p className="stat-label">{card.label}</p>
          <p
            className={
              'stat-value' +
              (card.tone === 'negative' ? ' stat-negative' : '') +
              (card.tone === 'positive' ? ' stat-positive' : '')
            }
          >
            {card.isCount
  ? `${card.value}${card.suffix || ""}`
  : formatCurrency(card.value)}
          </p>
        </div>
      ))}
    </div>
  );
}
