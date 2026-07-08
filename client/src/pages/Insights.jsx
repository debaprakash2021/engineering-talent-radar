import MainLayout from "@/components/layout/MainLayout";
import SectionHeader from "@/components/common/SectionHeader";
import AnalyticsOverview from "@/components/insights/AnalyticsOverview";
import MetricsGrid from "@/components/insights/MetricsGrid";
import HistoricalTrendChart from "@/components/insights/HistoricalTrendChart";
import TrendSummary from "@/components/insights/TrendSummary";

function Insights() {
  const historicalAnalytics = {
    growthRate: 12.84,
    hiringMomentum: 1.42,
    movingAverage: 1265,
    hiringTrend: "Increasing",
  };

  const insights = {
    postingChurnRate: {
      value: 0.182,
      sampleSize: 100,
      confidence: "High",
    },
    hiringVelocityIndex: {
      value: 1.38,
      confidence: "High",
    },
  };

  const snapshots = [
    { date: "Jul 01", jobCount: 1080 },
    { date: "Jul 02", jobCount: 1145 },
    { date: "Jul 03", jobCount: 1204 },
    { date: "Jul 04", jobCount: 1260 },
    { date: "Jul 05", jobCount: 1318 },
    { date: "Jul 06", jobCount: 1362 },
    { date: "Jul 07", jobCount: 1420 },
  ];

  return (
    <MainLayout>
      <div className="space-y-8">
        <SectionHeader
          title="Hiring Insights"
          description="Historical analytics and current hiring intelligence derived from immutable job snapshots."
        />

        <AnalyticsOverview historicalAnalytics={historicalAnalytics} />

        <MetricsGrid insights={insights} />

        <HistoricalTrendChart snapshots={snapshots} />

        <TrendSummary
          historicalAnalytics={historicalAnalytics}
          insights={insights}
        />
      </div>
    </MainLayout>
  );
}

export default Insights;