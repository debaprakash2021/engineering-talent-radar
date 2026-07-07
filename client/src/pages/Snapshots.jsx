import MainLayout from "../components/layout/MainLayout";

import SnapshotTable from "../components/snapshots/SnapshotTable";

import { useSnapshots } from "../hooks/useSnapshots";

function Snapshots() {
  const {
    data,
    isLoading,
    error,
  } = useSnapshots();

  if (isLoading) {
    return (
      <MainLayout>
        <p className="text-lg">
          Loading snapshots...
        </p>
      </MainLayout>
    );
  }

  if (error) {
    return (
      <MainLayout>
        <p className="text-red-600">
          Failed to load snapshots.
        </p>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="space-y-8">

        <div>
          <h1 className="text-4xl font-bold">
            Historical Snapshots
          </h1>

          <p className="mt-2 text-slate-500">
            Browse all collected hiring snapshots.
          </p>
        </div>

        <SnapshotTable
          snapshots={data.snapshots}
        />

      </div>
    </MainLayout>
  );
}

export default Snapshots;