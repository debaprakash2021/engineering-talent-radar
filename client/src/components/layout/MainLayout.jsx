import Sidebar from "./Sidebar";
import Header from "./Header";

function MainLayout({
  children,
  onRefresh,
  lastUpdated,
}) {
  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar />

      <div className="flex min-w-0 flex-1 flex-col">
        <Header
          onRefresh={onRefresh}
          lastUpdated={lastUpdated}
        />

        <main className="flex-1 overflow-y-auto p-8">
          {children}
        </main>
      </div>
    </div>
  );
}

export default MainLayout;