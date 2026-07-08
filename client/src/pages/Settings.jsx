import MainLayout from "@/components/layout/MainLayout";
import SectionHeader from "@/components/common/SectionHeader";
import EmptyState from "@/components/common/EmptyState";

function Settings() {
  return (
    <MainLayout>
      <div className="space-y-8">
        <SectionHeader
          title="Settings"
          description="Manage application preferences and data source configuration."
        />

        <EmptyState
          title="Settings Coming Soon"
          description="Configuration options will be implemented in a later phase."
        />
      </div>
    </MainLayout>
  );
}

export default Settings;