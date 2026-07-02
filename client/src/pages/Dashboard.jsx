import MainLayout from "../components/layout/MainLayout";
import StatsCards from "../components/dashboard/StatsCards";
import ChartsSection from "../components/dashboard/ChartsSection";
import InsightCards from "../components/dashboard/InsightCards";
import RecentSnapshots from "../components/dashboard/RecentSnapshots";

function Dashboard() {
  return (
    <MainLayout>
      <div className="space-y-10">
        {/* Welcome Section */}
        <div>
          <p className="text-sm font-medium text-slate-500">
            Good Afternoon 👋
          </p>

          <h1 className="mt-2 text-4xl font-bold text-slate-900">
            Engineering Talent Intelligence
          </h1>

          <p className="mt-3 text-slate-600">
            Monitor engineering hiring trends, market insights, and hiring
            velocity across the ecosystem.
          </p>
        </div>

        {/* KPI Cards */}
        <StatsCards />

        {/* Chart + Insights */}
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
          <div className="xl:col-span-2">
            <ChartsSection />
          </div>

          <InsightCards />
        </div>

        {/* Recent Snapshots */}
        <RecentSnapshots />
      </div>
    </MainLayout>
  );
}

export default Dashboard;