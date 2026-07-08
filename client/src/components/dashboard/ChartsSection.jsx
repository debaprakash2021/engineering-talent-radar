import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import HiringTrendChart from "../charts/HiringTrendChart";
import EmptyState from "../common/EmptyState";

function ChartsSection({ chartData = [] }) {
  if (!chartData.length) {
    return (
      <Card className="h-full">
        <CardHeader>
          <CardTitle>Hiring Trend</CardTitle>

          <CardDescription>
            Historical engineering hiring activity
          </CardDescription>
        </CardHeader>

        <CardContent>
          <EmptyState
            title="No Historical Data"
            description="Historical hiring snapshots will appear here."
          />
        </CardContent>
      </Card>
    );
  }

  const formattedData = chartData.map((snapshot) => ({
    date: new Date(snapshot.date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
    }),
    jobCount: snapshot.jobCount,
  }));

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Hiring Trend</CardTitle>

        <CardDescription>
          {formattedData.length} historical snapshots analysed
        </CardDescription>
      </CardHeader>

      <CardContent>
        <HiringTrendChart data={formattedData} />
      </CardContent>
    </Card>
  );
}

export default ChartsSection;