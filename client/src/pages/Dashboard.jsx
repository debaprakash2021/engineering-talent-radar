import MainLayout from "../components/layout/MainLayout";
import StatsCards from "../components/dashboard/StatsCards";
import ChartsSection from "../components/dashboard/ChartsSection";
import InsightCards from "../components/dashboard/InsightCards";
import RecentSnapshots from "../components/dashboard/RecentSnapshots";

import { useInsights } from "../hooks/useInsights";

function Dashboard() {
  const { data, isLoading, error } = useInsights();

  if (isLoading) {
    return (
      <MainLayout>
        <div className="flex items-center justify-center py-20">
          <p className="text-lg font-medium text-slate-600">
            Loading hiring insights...
          </p>
        </div>
      </MainLayout>
    );
  }

  if (error) {
    return (
      <MainLayout>
        <div className="flex items-center justify-center py-20">
          <p className="text-lg font-medium text-red-600">
            Failed to load hiring insights.
          </p>
        </div>
      </MainLayout>
    );
  }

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
        <StatsCards stats={data?.stats} />

        {/* Charts + Insights */}
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
          <div className="xl:col-span-2">
            <ChartsSection chartData={data?.chartData} />
          </div>

          <InsightCards
          insights={data?.insights}
          historicalAnalytics={data?.historicalAnalytics}
          />
        </div>

        {/* Recent Snapshots */}
        <RecentSnapshots snapshots={data?.recentSnapshots} />

      </div>
    </MainLayout>
  );
}

export default Dashboard;