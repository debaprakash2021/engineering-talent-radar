import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

import CustomTooltip from "./CustomTooltip";

function HiringTrendChart({
  data = [],
  dataKey = "jobCount",
}) {
  return (
    <ResponsiveContainer width="100%" height={360}>
      <LineChart
        data={data}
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
          dataKey="date"
          tickLine={false}
          axisLine={false}
        />

        <YAxis
          allowDecimals={false}
          tickLine={false}
          axisLine={false}
        />

        <Tooltip content={<CustomTooltip />} />

        <Line
          type="monotone"
          dataKey={dataKey}
          strokeWidth={3}
          dot={{ r: 4 }}
          activeDot={{ r: 7 }}
          animationDuration={800}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}

export default HiringTrendChart;