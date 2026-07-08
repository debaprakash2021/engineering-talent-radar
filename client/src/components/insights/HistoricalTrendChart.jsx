import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import HiringTrendChart from "../charts/HiringTrendChart";

function HistoricalTrendChart({ snapshots }) {
  if (!snapshots?.length) {
    return null;
  }

  const chartData = snapshots.map((snapshot) => ({
    date: snapshot.date,
    jobCount: snapshot.jobCount,
  }));

  return (
    <Card>
      <CardHeader>
        <CardTitle>Historical Hiring Trend</CardTitle>
      </CardHeader>

      <CardContent>
        <HiringTrendChart data={chartData} />
      </CardContent>
    </Card>
  );
}

export default HistoricalTrendChart;