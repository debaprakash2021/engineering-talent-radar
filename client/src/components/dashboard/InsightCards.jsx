import {
  FaArrowRotateLeft,
  FaGaugeHigh,
  FaShieldHalved,
} from "react-icons/fa6";

import MetricCard from "../common/MetricCard";

function InsightCards({
  insights,
  historicalAnalytics,
}) {
  if (!insights || !historicalAnalytics) {
    return null;
  }

  const {
    postingChurnRate,
    hiringVelocityIndex,
  } = insights;

  const { hiringTrend } = historicalAnalytics;

  return (
    <div className="space-y-6">

      <MetricCard
        title="Posting Churn"
        value={`${(postingChurnRate.value * 100).toFixed(2)}%`}
        description="Jobs changed since previous snapshot"
        icon={<FaArrowRotateLeft />}
        footer={
          <p className="text-sm text-slate-500">
            Sample Size: {postingChurnRate.sampleSize}
          </p>
        }
      />

      <MetricCard
        title="Hiring Velocity"
        value={hiringVelocityIndex.value.toFixed(2)}
        description="Current hiring velocity"
        icon={<FaGaugeHigh />}
        footer={
          <p className="text-sm text-slate-500">
            Confidence: {hiringVelocityIndex.confidence}
          </p>
        }
      />

      <MetricCard
        title="Hiring Trend"
        value={hiringTrend}
        description="Overall market direction"
        icon={<FaShieldHalved />}
      />

    </div>
  );
}

export default InsightCards;