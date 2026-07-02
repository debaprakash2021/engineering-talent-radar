import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Badge } from "@/components/ui/badge";

function InsightCards() {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Hiring Insights</CardTitle>
      </CardHeader>

      <CardContent className="space-y-5">

        <div className="flex items-start justify-between">
          <div>
            <h3 className="font-semibold text-slate-900">
              Hiring Momentum
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              Engineering hiring activity continues to grow compared to the previous snapshot.
            </p>
          </div>

          <Badge className="bg-green-600">
            High
          </Badge>
        </div>

        <div className="flex items-start justify-between">
          <div>
            <h3 className="font-semibold text-slate-900">
              Churn Stability
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              Job removals remain within a healthy range.
            </p>
          </div>

          <Badge variant="secondary">
            Medium
          </Badge>
        </div>

        <div className="flex items-start justify-between">
          <div>
            <h3 className="font-semibold text-slate-900">
              Market Signal
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              Engineering demand appears stable across tracked companies.
            </p>
          </div>

          <Badge>
            Active
          </Badge>
        </div>

      </CardContent>
    </Card>
  );
}

export default InsightCards;    