import {
  FaArrowTrendUp,
  FaBolt,
  FaChartLine,
  FaWaveSquare,
} from "react-icons/fa6";

import MetricCard from "../common/MetricCard";

function AnalyticsOverview({
  historicalAnalytics,
}) {
  if (!historicalAnalytics) {
    return null;
  }

  const {
    growthRate,
    hiringMomentum,
    movingAverage,
    hiringTrend,
  } = historicalAnalytics;

  return (
    <section className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">

      <MetricCard
        title="Growth Rate"
        value={`${growthRate.toFixed(2)}%`}
        description="Overall hiring growth"
        icon={<FaArrowTrendUp />}
      />

      <MetricCard
        title="Hiring Momentum"
        value={hiringMomentum.toFixed(2)}
        description="Average hiring acceleration"
        icon={<FaBolt />}
      />

      <MetricCard
        title="Moving Average"
        value={`${movingAverage} Jobs`}
        description="Average jobs per snapshot"
        icon={<FaChartLine />}
      />

      <MetricCard
        title="Hiring Trend"
        value={hiringTrend}
        description="Overall market direction"
        icon={<FaWaveSquare />}
      />

    </section>
  );
}

export default AnalyticsOverview;