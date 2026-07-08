import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import EmptyState from "../common/EmptyState";
import StatusBadge from "../common/StatusBadge";

function RecentSnapshots({ snapshots = [] }) {
  if (!snapshots.length) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Recent Snapshots</CardTitle>
        </CardHeader>

        <CardContent>
          <EmptyState
            title="No Snapshots"
            description="Historical snapshots will appear after data ingestion."
          />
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

              {index === 0 ? (
                <StatusBadge
                  label="Latest"
                  variant="success"
                />
              ) : (
                <StatusBadge
                  label="Historical"
                  variant="neutral"
                />
              )}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

export default RecentSnapshots;