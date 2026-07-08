import {
  FaArrowRotateLeft,
  FaGaugeHigh,
  FaShieldHalved,
} from "react-icons/fa6";

import MetricCard from "../common/MetricCard";

function MetricsGrid({ insights }) {
  if (!insights) {
    return null;
  }

  const {
    postingChurnRate,
    hiringVelocityIndex,
  } = insights;

  return (
    <section className="grid grid-cols-1 gap-6 md:grid-cols-3">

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
        description="Current hiring velocity index"
        icon={<FaGaugeHigh />}
        footer={
          <p className="text-sm text-slate-500">
            Confidence: {hiringVelocityIndex.confidence}
          </p>
        }
      />

      <MetricCard
        title="Confidence"
        value={postingChurnRate.confidence}
        description="Reliability of computed insights"
        icon={<FaShieldHalved />}
        footer={
          <p className="text-sm text-slate-500">
            Computed using {postingChurnRate.sampleSize} jobs
          </p>
        }
      />

    </section>
  );
}

export default MetricsGrid;