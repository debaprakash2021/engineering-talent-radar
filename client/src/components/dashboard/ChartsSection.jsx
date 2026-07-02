import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

function ChartsSection() {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Hiring Trend</CardTitle>
      </CardHeader>

      <CardContent>

        <div className="flex h-72 items-center justify-center rounded-lg border-2 border-dashed border-slate-300 bg-slate-50">

          <div className="text-center">

            <h3 className="text-lg font-semibold text-slate-700">
              Hiring Trend Visualization
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              Recharts integration will be added in the next branch.
            </p>

          </div>

        </div>

      </CardContent>
    </Card>
  );
}

export default ChartsSection;