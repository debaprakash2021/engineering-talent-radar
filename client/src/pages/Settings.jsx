import MainLayout from "../components/layout/MainLayout";

function Settings() {
  return (
    <MainLayout>
      <div className="space-y-4">
        <h1 className="text-4xl font-bold text-slate-900">
          Settings
        </h1>

        <p className="text-slate-600">
          Configure application preferences and data sources.
        </p>
      </div>
    </MainLayout>
  );
}

export default Settings;