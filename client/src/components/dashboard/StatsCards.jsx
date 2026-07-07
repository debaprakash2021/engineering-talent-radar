import {
  FaBriefcase,
  FaBuilding,
  FaChartLine,
  FaFire,
} from "react-icons/fa";

import DashboardCard from "./DashboardCard";

function StatsCards({ stats }) {
  const totalJobs = stats?.totalJobs ?? "--";
  const totalCompanies = stats?.totalCompanies ?? "--";

  const hiringVelocity =
    stats?.hiringVelocity !== undefined
      ? stats.hiringVelocity.toFixed(2)
      : "--";

  const postingChurn =
    stats?.postingChurn !== undefined
      ? `${(stats.postingChurn * 100).toFixed(2)}%`
      : "--";

  return (
    <section className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
      <DashboardCard
        title="Jobs Collected"
        value={totalJobs}
        description="Engineering jobs analysed"
        icon={<FaBriefcase />}
      />

      <DashboardCard
        title="Companies"
        value={totalCompanies}
        description="Unique hiring companies"
        icon={<FaBuilding />}
      />

      <DashboardCard
        title="Hiring Velocity"
        value={hiringVelocity}
        description="Compared to previous snapshot"
        icon={<FaChartLine />}
      />

      <DashboardCard
        title="Posting Churn"
        value={postingChurn}
        description="Jobs removed since last snapshot"
        icon={<FaFire />}
      />
    </section>
  );
}

export default StatsCards;