import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Badge } from "@/components/ui/badge";

function InsightCards({
  insights,
  historicalAnalytics,
}) {
  if (!insights || !historicalAnalytics) {
    return (
      <Card className="h-full">
        <CardHeader>
          <CardTitle>Hiring Insights</CardTitle>
        </CardHeader>

        <CardContent>
          <p className="text-sm text-slate-500">
            No insight data available.
          </p>
        </CardContent>
      </Card>
    );
  }

  const {
    postingChurnRate,
    hiringVelocityIndex,
  } = insights;

  const {
    growthRate,
    hiringTrend,
    movingAverage,
    hiringMomentum,
  } = historicalAnalytics;

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Hiring Insights</CardTitle>
      </CardHeader>

      <CardContent className="space-y-6">

        <div className="flex items-start justify-between">
          <div>
            <h3 className="font-semibold">
              Posting Churn
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              {(postingChurnRate.value * 100).toFixed(2)}% jobs changed
              since the previous snapshot.
            </p>
          </div>

          <Badge>
            {postingChurnRate.confidence}
          </Badge>
        </div>

        <div className="flex items-start justify-between">
          <div>
            <h3 className="font-semibold">
              Hiring Velocity
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              Velocity Index:{" "}
              {hiringVelocityIndex.value.toFixed(2)}
            </p>
          </div>

          <Badge>
            {hiringVelocityIndex.confidence}
          </Badge>
        </div>

        <div className="flex items-start justify-between">
          <div>
            <h3 className="font-semibold">
              Hiring Trend
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              Historical trend across collected snapshots.
            </p>
          </div>

          <Badge variant="secondary">
            {hiringTrend}
          </Badge>
        </div>

        <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
          <p className="text-sm text-slate-500">
            Growth Rate
          </p>

          <p className="text-xl font-bold">
            {growthRate.toFixed(2)}%
          </p>

          <p className="mt-3 text-sm text-slate-500">
            Moving Average
          </p>

          <p className="font-semibold">
            {movingAverage} Jobs
          </p>

          <p className="mt-3 text-sm text-slate-500">
            Hiring Momentum
          </p>

          <p className="font-semibold">
            {hiringMomentum}
          </p>
        </div>

      </CardContent>
    </Card>
  );
}

export default InsightCards;