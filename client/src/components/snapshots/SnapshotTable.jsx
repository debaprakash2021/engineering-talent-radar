import EmptyState from "../common/EmptyState";
import StatusBadge from "../common/StatusBadge";

function SnapshotTable({ snapshots = [] }) {
  if (!snapshots.length) {
    return (
      <EmptyState
        title="No Snapshots"
        description="Historical snapshots will appear here after data collection."
      />
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <table className="min-w-full divide-y divide-slate-200">
        <thead className="bg-slate-100">
          <tr>
            <th className="px-6 py-3 text-left text-sm font-semibold text-slate-700">
              Date
            </th>

            <th className="px-6 py-3 text-left text-sm font-semibold text-slate-700">
              Source
            </th>

            <th className="px-6 py-3 text-left text-sm font-semibold text-slate-700">
              Jobs
            </th>

            <th className="px-6 py-3 text-left text-sm font-semibold text-slate-700">
              Created
            </th>

            <th className="px-6 py-3 text-center text-sm font-semibold text-slate-700">
              Status
            </th>
          </tr>
        </thead>

        <tbody className="divide-y divide-slate-200">
          {snapshots.map((snapshot, index) => (
            <tr
              key={snapshot.id ?? snapshot.date}
              className="transition hover:bg-slate-50"
            >
              <td className="px-6 py-4">
                {new Date(snapshot.date).toLocaleDateString("en-IN")}
              </td>

              <td className="px-6 py-4 capitalize">
                {snapshot.source}
              </td>

              <td className="px-6 py-4 font-medium">
                {snapshot.jobCount}
              </td>

              <td className="px-6 py-4">
                {new Date(snapshot.createdAt).toLocaleString("en-IN")}
              </td>

              <td className="px-6 py-4 text-center">
                <StatusBadge
                  label={index === 0 ? "Latest" : "Archived"}
                  variant={index === 0 ? "success" : "neutral"}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default SnapshotTable;