import {
  Card,
  CardHeader,
  CardContent,
  CardTitle,
} from "@/components/ui/card";

function DashboardCard({
  title,
  value,
  description,
  icon,
}) {
  return (
    <Card className="shadow-sm hover:shadow-md transition-shadow">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium text-slate-500">
          {title}
        </CardTitle>

        <div className="text-xl text-slate-700">
          {icon}
        </div>
      </CardHeader>

      <CardContent>
        <h2 className="text-3xl font-bold">
          {value}
        </h2>

        <p className="mt-2 text-sm text-slate-500">
          {description}
        </p>
      </CardContent>
    </Card>
  );
}

export default DashboardCard;