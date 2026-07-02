import {
  FaBriefcase,
  FaBuilding,
  FaChartLine,
  FaFire,
} from "react-icons/fa";

import DashboardCard from "./DashboardCard";

function StatsCards({ stats }) {
  if (!stats) {
    return (
      <section className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
        <DashboardCard
          title="Jobs Collected"
          value="--"
          description="Engineering jobs analysed"
          icon={<FaBriefcase />}
        />

        <DashboardCard
          title="Companies"
          value="--"
          description="Unique hiring companies"
          icon={<FaBuilding />}
        />

        <DashboardCard
          title="Hiring Velocity"
          value="--"
          description="Compared to previous snapshot"
          icon={<FaChartLine />}
        />

        <DashboardCard
          title="Posting Churn"
          value="--"
          description="Jobs removed since last snapshot"
          icon={<FaFire />}
        />
      </section>
    );
  }

  return (
    <section className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">

      <DashboardCard
        title="Jobs Collected"
        value={stats.totalJobs}
        description="Engineering jobs analysed"
        icon={<FaBriefcase />}
      />

      <DashboardCard
        title="Companies"
        value={stats.totalCompanies}
        description="Unique hiring companies"
        icon={<FaBuilding />}
      />

      <DashboardCard
        title="Hiring Velocity"
        value={stats.hiringVelocity.toFixed(2)}
        description="Compared to previous snapshot"
        icon={<FaChartLine />}
      />

      <DashboardCard
        title="Posting Churn"
        value={`${(stats.postingChurn * 100).toFixed(2)}%`}
        description="Jobs removed since last snapshot"
        icon={<FaFire />}
      />

    </section>
  );
}

export default StatsCards;