import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

function TrendSummary({
  historicalAnalytics,
  insights,
}) {
  if (!historicalAnalytics || !insights) {
    return null;
  }

  const {
    growthRate,
    hiringTrend,
  } = historicalAnalytics;

  const {
    postingChurnRate,
    hiringVelocityIndex,
  } = insights;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Trend Summary</CardTitle>
      </CardHeader>

      <CardContent className="space-y-4 text-sm leading-7 text-slate-600">

        <p>
          Hiring activity is currently{" "}
          <strong>{hiringTrend.toLowerCase()}</strong> with an
          overall growth rate of{" "}
          <strong>{growthRate.toFixed(2)}%</strong>.
        </p>

        <p>
          The latest snapshot reports a posting churn of{" "}
          <strong>
            {(postingChurnRate.value * 100).toFixed(2)}%
          </strong>{" "}
          with a confidence level of{" "}
          <strong>{postingChurnRate.confidence}</strong>.
        </p>

        <p>
          The Hiring Velocity Index is currently{" "}
          <strong>
            {hiringVelocityIndex.value.toFixed(2)}
          </strong>
          , indicating the current pace of hiring activity.
        </p>

      </CardContent>
    </Card>
  );
}

export default TrendSummary;