import MainLayout from "@/components/layout/MainLayout";
import SectionHeader from "@/components/common/SectionHeader";
import EmptyState from "@/components/common/EmptyState";

function Snapshots() {
  return (
    <MainLayout>
      <div className="space-y-8">
        <SectionHeader
          title="Historical Snapshots"
          description="Browse all immutable hiring snapshots collected over time."
        />

        <EmptyState
          title="No Snapshot History"
          description="Snapshot history will appear here after backend integration."
        />
      </div>
    </MainLayout>
  );
}

export default Snapshots;