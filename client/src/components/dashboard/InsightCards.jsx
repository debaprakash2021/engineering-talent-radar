import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Badge } from "@/components/ui/badge";

function InsightCards({ insights }) {
  if (!insights) {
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

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Hiring Insights</CardTitle>
      </CardHeader>

      <CardContent className="space-y-5">

        <div className="flex items-start justify-between">
          <div>
            <h3 className="font-semibold text-slate-900">
              Posting Churn Rate
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              {(postingChurnRate.value * 100).toFixed(2)}% of tracked jobs changed compared to the previous snapshot.
            </p>
          </div>

          <Badge>
            {postingChurnRate.confidence}
          </Badge>
        </div>

        <div className="flex items-start justify-between">
          <div>
            <h3 className="font-semibold text-slate-900">
              Hiring Velocity Index
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              Current hiring velocity score:{" "}
              {hiringVelocityIndex.value.toFixed(2)}
            </p>
          </div>

          <Badge>
            {hiringVelocityIndex.confidence}
          </Badge>
        </div>

        <div className="flex items-start justify-between">
          <div>
            <h3 className="font-semibold text-slate-900">
              Sample Size
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              Based on {postingChurnRate.sampleSize} normalized job postings.
            </p>
          </div>

          <Badge variant="secondary">
            Verified
          </Badge>
        </div>

      </CardContent>
    </Card>
  );
}

export default InsightCards;