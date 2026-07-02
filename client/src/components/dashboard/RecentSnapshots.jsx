import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

function RecentSnapshots() {

  const snapshots = [
    {
      date: "2026-07-02",
      jobs: 1284,
      companies: 217,
    },
    {
      date: "2026-07-01",
      jobs: 1215,
      companies: 210,
    },
    {
      date: "2026-06-30",
      jobs: 1180,
      companies: 205,
    },
  ];

  return (
    <Card>

      <CardHeader>
        <CardTitle>
          Recent Snapshots
        </CardTitle>
      </CardHeader>

      <CardContent>

        <div className="space-y-4">

          {snapshots.map((snapshot) => (
            <div
              key={snapshot.date}
              className="flex items-center justify-between rounded-lg border p-4"
            >
              <div>
                <p className="font-medium">
                  {snapshot.date}
                </p>

                <p className="text-sm text-slate-500">
                  {snapshot.jobs} Jobs
                </p>
              </div>

              <div className="text-right">
                <p className="font-semibold">
                  {snapshot.companies}
                </p>

                <p className="text-sm text-slate-500">
                  Companies
                </p>
              </div>
            </div>
          ))}

        </div>

      </CardContent>

    </Card>
  );
}

export default RecentSnapshots;