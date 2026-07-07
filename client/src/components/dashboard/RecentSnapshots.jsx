import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

function RecentSnapshots({ snapshots = [] }) {
  if (snapshots.length === 0) {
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
          {snapshots.map((snapshot, index) => (
            <div
              key={snapshot.date}
              className="flex items-center justify-between rounded-lg border border-slate-200 p-4 transition hover:bg-slate-50"
            >
              <div>
                <p className="font-semibold text-slate-900">
                  {new Date(snapshot.date).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}
                </p>

                <p className="mt-1 text-sm text-slate-500">
                  {snapshot.jobCount} Engineering Jobs
                </p>
              </div>

              <div className="text-right">
                {index === 0 && (
                  <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
                    Latest
                  </span>
                )}

                {index !== 0 && (
                  <span className="text-sm text-slate-400">
                    Historical
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

export default RecentSnapshots;