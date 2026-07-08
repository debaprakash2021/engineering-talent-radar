import MainLayout from "@/components/layout/MainLayout";
import Loading from "@/components/ui/Loading";
import ErrorState from "@/components/ui/ErrorState";

import StatsCards from "@/components/dashboard/StatsCards";
import ChartsSection from "@/components/dashboard/ChartsSection";
import InsightCards from "@/components/dashboard/InsightCards";
import RecentSnapshots from "@/components/dashboard/RecentSnapshots";

import { useInsights } from "@/hooks/useInsights";

function Dashboard() {
  const {
    data,
    isLoading,
    error,
    refetch,
  } = useInsights();

  if (isLoading) {
    return (
      <MainLayout>
        <Loading message="Loading hiring dashboard..." />
      </MainLayout>
    );
  }

  if (error) {
    return (
      <MainLayout>
        <ErrorState
          title="Failed to load dashboard"
          description="Unable to retrieve hiring insights from the server."
        />
      </MainLayout>
    );
  }

  return (
    <MainLayout
      onRefresh={refetch}
      lastUpdated={
        data?.recentSnapshots?.length
          ? new Date(
              data.recentSnapshots[0].date
            ).toLocaleDateString("en-IN", {
              day: "numeric",
              month: "short",
              year: "numeric",
            })
          : "N/A"
      }
    >
      <div className="space-y-10">
        <div>
          <p className="text-sm font-medium text-slate-500">
            Engineering Talent Radar
          </p>

          <h2 className="mt-2 text-4xl font-bold text-slate-900">
            Engineering Talent Intelligence
          </h2>

          <p className="mt-3 text-slate-600">
            Monitor engineering hiring trends, market insights, and hiring
            velocity across the ecosystem.
          </p>
        </div>

        <StatsCards stats={data?.stats} />

        <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
          <div className="xl:col-span-2">
            <ChartsSection chartData={data?.chartData} />
          </div>

          <InsightCards
            insights={data?.insights}
            historicalAnalytics={data?.historicalAnalytics}
          />
        </div>

        <RecentSnapshots snapshots={data?.recentSnapshots} />
      </div>
    </MainLayout>
  );
}

export default Dashboard;