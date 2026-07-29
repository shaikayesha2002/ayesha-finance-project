import DashboardCards from "../components/DashboardCards";
import Notifications from "../components/Notifications";

import SpendingOverview from "../components/SpendingOverview";
import GoalSnapshot from "../components/GoalSnapshot";
import RecentActivity from "../components/RecentActivity";

export default function Dashboard() {
  return (
    <div className="dashboard">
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