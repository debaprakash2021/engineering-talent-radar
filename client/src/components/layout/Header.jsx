import { useLocation } from "react-router-dom";

const pageConfig = {
  "/": {
    title: "Dashboard",
    subtitle: "Engineering Hiring Intelligence Platform",
  },

  "/insights": {
    title: "Hiring Insights",
    subtitle: "Hiring Analytics Workspace",
  },

  "/snapshots": {
    title: "Historical Snapshots",
    subtitle: "Immutable Snapshot History",
  },

  "/settings": {
    title: "Settings",
    subtitle: "Application Configuration",
  },
};

function Header({
  onRefresh,
  lastUpdated = "Just Now",
}) {
  const { pathname } = useLocation();

  const currentPage =
    pageConfig[pathname] ?? pageConfig["/"];

  return (
    <header className="flex h-20 items-center justify-between border-b border-slate-200 bg-white px-8">
      <div>
        <p className="text-sm font-medium text-slate-500">
          {currentPage.subtitle}
        </p>

        <h1 className="mt-1 text-3xl font-bold text-slate-900">
          {currentPage.title}
        </h1>
      </div>

      <div className="flex items-center gap-4">
        <div className="text-right">
          <p className="text-xs text-slate-500">
            Last Updated
          </p>

          <p className="text-sm font-medium text-slate-700">
            {lastUpdated}
          </p>
        </div>

        <button
          type="button"
          onClick={onRefresh}
          className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50"
          disabled={!onRefresh}
        >
          Refresh
        </button>
      </div>
    </header>
  );
}

export default Header;