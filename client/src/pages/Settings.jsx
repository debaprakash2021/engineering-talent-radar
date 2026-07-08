import MainLayout from "@/components/layout/MainLayout";
import SectionHeader from "@/components/common/SectionHeader";
import EmptyState from "@/components/common/EmptyState";

function Settings() {
  return (
    <MainLayout>
      <div className="space-y-8">
        <SectionHeader
          description="Manage application preferences and future data-source configuration."
        />

        <EmptyState
          title="Settings Workspace"
          description="Application configuration features will be added in upcoming iterations."
        />
      </div>
    </MainLayout>
  );
}

export default Settings;