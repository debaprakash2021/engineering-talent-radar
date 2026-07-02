import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

function RecentSnapshots({ snapshots }) {
  if (!snapshots || snapshots.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Recent Snapshots</CardTitle>
        </CardHeader>

        <CardContent>
          <p className="text-sm text-slate-500">
            No snapshot history available.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Snapshots</CardTitle>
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
                  {snapshot.jobCount} Jobs
                </p>
              </div>

              <div className="text-right">
                <p className="font-semibold">
                  Snapshot
                </p>

                <p className="text-sm text-slate-500">
                  Recorded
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