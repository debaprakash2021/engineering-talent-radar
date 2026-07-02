import {
  FaBriefcase,
  FaBuilding,
  FaChartLine,
  FaFire,
} from "react-icons/fa";

import DashboardCard from "./DashboardCard";

function StatsCards() {
  return (
    <section className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">

      <DashboardCard
        title="Jobs Collected"
        value="1,284"
        description="Engineering jobs analysed"
        icon={<FaBriefcase />}
      />

      <DashboardCard
        title="Companies"
        value="217"
        description="Unique hiring companies"
        icon={<FaBuilding />}
      />

      <DashboardCard
        title="Hiring Velocity"
        value="+18%"
        description="Compared to previous snapshot"
        icon={<FaChartLine />}
      />

      <DashboardCard
        title="Posting Churn"
        value="7%"
        description="Jobs removed since last snapshot"
        icon={<FaFire />}
      />

    </section>
  );
}

export default StatsCards;