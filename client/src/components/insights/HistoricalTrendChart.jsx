import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import HiringTrendChart from "../charts/HiringTrendChart";
import EmptyState from "../common/EmptyState";

function HistoricalTrendChart({ snapshots = [] }) {
  if (!snapshots.length) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Historical Hiring Trend</CardTitle>

          <CardDescription>
            Hiring trend across historical snapshots
          </CardDescription>
        </CardHeader>

        <CardContent>
          <EmptyState
            title="No Historical Data"
            description="Historical hiring trends will appear after snapshot collection."
          />
        </CardContent>
      </Card>
    );
  }

  const chartData = snapshots.map((snapshot) => ({
    date: snapshot.date,
    jobCount: snapshot.jobCount,
  }));

  return (
    <Card>
      <CardHeader>
        <CardTitle>Historical Hiring Trend</CardTitle>

        <CardDescription>
          {chartData.length} snapshots analysed
        </CardDescription>
      </CardHeader>

      <CardContent>
        <HiringTrendChart data={chartData} />
      </CardContent>
    </Card>
  );
}

export default HistoricalTrendChart;