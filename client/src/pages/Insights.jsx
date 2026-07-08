import MainLayout from "@/components/layout/MainLayout";
import Loading from "@/components/ui/Loading";
import ErrorState from "@/components/ui/ErrorState";

import SectionHeader from "@/components/common/SectionHeader";

import AnalyticsOverview from "@/components/insights/AnalyticsOverview";
import MetricsGrid from "@/components/insights/MetricsGrid";
import HistoricalTrendChart from "@/components/insights/HistoricalTrendChart";
import TrendSummary from "@/components/insights/TrendSummary";

import { useInsights } from "@/hooks/useInsights";

function Insights() {
  const {
    data,
    isLoading,
    error,
    refetch,
  } = useInsights();

  if (isLoading) {
    return (
      <MainLayout>
        <Loading message="Loading hiring analytics..." />
      </MainLayout>
    );
  }

  if (error) {
    return (
      <MainLayout>
        <ErrorState
          title="Failed to load analytics"
          description="Unable to retrieve hiring analytics."
        />
      </MainLayout>
    );
  }

  if (!data?.success) {
    return (
      <MainLayout>
        <ErrorState
          title="No Insights Available"
          description="At least two snapshots are required to compute hiring analytics."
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
      <div className="space-y-8">
        <SectionHeader
          description="Historical analytics and market intelligence derived from immutable hiring snapshots."
        />

        <AnalyticsOverview
          historicalAnalytics={data.historicalAnalytics}
        />

        <MetricsGrid
          insights={data.insights}
        />

        <HistoricalTrendChart
          snapshots={data.chartData}
        />

        <TrendSummary
          historicalAnalytics={data.historicalAnalytics}
          insights={data.insights}
        />
      </div>
    </MainLayout>
  );
}

export default Insights;