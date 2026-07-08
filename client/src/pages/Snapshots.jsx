import MainLayout from "@/components/layout/MainLayout";
import Loading from "@/components/ui/Loading";
import ErrorState from "@/components/ui/ErrorState";

import SectionHeader from "@/components/common/SectionHeader";
import SnapshotTable from "@/components/snapshots/SnapshotTable";

import { useSnapshots } from "@/hooks/useSnapshots";

function Snapshots() {
  const {
    data,
    isLoading,
    error,
    refetch,
  } = useSnapshots();

  if (isLoading) {
    return (
      <MainLayout>
        <Loading message="Loading snapshots..." />
      </MainLayout>
    );
  }

  if (error) {
    return (
      <MainLayout>
        <ErrorState
          title="Failed to load snapshots"
          description="Unable to retrieve historical snapshots."
        />
      </MainLayout>
    );
  }

  return (
    <MainLayout
      onRefresh={refetch}
      lastUpdated={
        data?.snapshots?.length
          ? new Date(
              data.snapshots[0].createdAt
            ).toLocaleString("en-IN")
          : "N/A"
      }
    >
      <div className="space-y-8">
        <SectionHeader
          description="Browse immutable hiring snapshots collected over time."
        />

        <SnapshotTable
          snapshots={data?.snapshots ?? []}
        />
      </div>
    </MainLayout>
  );
}

export default Snapshots;