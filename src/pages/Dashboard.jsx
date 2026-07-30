import DashboardCards from "../components/DashboardCards";
import Notifications from "../components/Notifications";
import SpendingOverview from "../components/SpendingOverview";
import GoalSnapshot from "../components/GoalSnapshot";
import RecentActivity from "../components/RecentActivity";

export default function Dashboard() {
  const hour = new Date().getHours();

  let greeting = "Good Evening";
  let emoji = "🌙";
  let message = "Review today's spending and plan ahead.";

  if (hour < 12) {
    greeting = "Good Morning";
    emoji = "🌅";
    message = "Start your day with a smart budget.";
  } else if (hour < 17) {
    greeting = "Good Afternoon";
    emoji = "☀️";
    message = "Stay on top of your finances today.";
  }

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h2>
          {emoji} {greeting}, Ayesha
        </h2>

        <h1>My Budget Planner</h1>

        <p>{message}</p>
      </div>

      <Notifications />

      <DashboardCards />

      <div className="dashboard-columns">
        <div className="dashboard-main">
          <SpendingOverview />
          <RecentActivity />
        </div>

        <div className="dashboard-side">
          <GoalSnapshot />
        </div>
      </div>
    </div>
  );
}