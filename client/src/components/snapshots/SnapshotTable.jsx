function SnapshotTable({ snapshots = [] }) {
  return (
    <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
      <table className="min-w-full">
        <thead className="bg-slate-100">
          <tr>
            <th className="px-6 py-3 text-left text-sm font-semibold">
              Date
            </th>

            <th className="px-6 py-3 text-left text-sm font-semibold">
              Source
            </th>

            <th className="px-6 py-3 text-left text-sm font-semibold">
              Jobs
            </th>

            <th className="px-6 py-3 text-left text-sm font-semibold">
              Created At
            </th>
          </tr>
        </thead>

        <tbody>
          {snapshots.map((snapshot) => (
            <tr
              key={snapshot.id}
              className="border-t border-slate-200 hover:bg-slate-50"
            >
              <td className="px-6 py-4">
                {new Date(snapshot.date).toLocaleDateString(
                  "en-IN"
                )}
              </td>

              <td className="px-6 py-4 capitalize">
                {snapshot.source}
              </td>

              <td className="px-6 py-4">
                {snapshot.jobCount}
              </td>

              <td className="px-6 py-4">
                {new Date(
                  snapshot.createdAt
                ).toLocaleString("en-IN")}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default SnapshotTable;