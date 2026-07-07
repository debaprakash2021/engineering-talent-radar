import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

function ChartsSection({ chartData = [] }) {
  if (chartData.length === 0) {
    return (
      <Card className="h-full">
        <CardHeader>
          <CardTitle>Hiring Trend</CardTitle>
          <CardDescription>
            Historical engineering hiring activity
          </CardDescription>
        </CardHeader>

        <CardContent>
          <div className="flex h-80 items-center justify-center rounded-lg border border-dashed border-slate-300">
            <p className="text-sm text-slate-500">
              No historical hiring data available.
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  const formattedData = chartData.map((snapshot) => ({
    ...snapshot,
    formattedDate: new Date(snapshot.date).toLocaleDateString(
      "en-IN",
      {
        day: "numeric",
        month: "short",
      }
    ),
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
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={formattedData}
              margin={{
                top: 10,
                right: 20,
                left: 0,
                bottom: 0,
              }}
            >
              <CartesianGrid
                strokeDasharray="4 4"
                vertical={false}
              />

              <XAxis
                dataKey="formattedDate"
                tickLine={false}
                axisLine={false}
              />

              <YAxis
                allowDecimals={false}
                tickLine={false}
                axisLine={false}
              />

              <Tooltip
                formatter={(value) => [
                  `${value} Jobs`,
                  "Engineering Jobs",
                ]}
              />

              <Line
                type="monotone"
                dataKey="jobCount"
                strokeWidth={3}
                dot={{
                  r: 4,
                }}
                activeDot={{
                  r: 7,
                }}
                animationDuration={1000}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}

export default ChartsSection;