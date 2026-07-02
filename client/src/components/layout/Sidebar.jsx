import {
  FaChartLine,
  FaLightbulb,
  FaDatabase,
  FaCog,
} from "react-icons/fa";

function Sidebar() {
  return (
    <aside className="w-64 bg-slate-950 text-white flex flex-col">
      <div className="border-b border-slate-800 p-6">
        <h2 className="text-xl font-bold">
          Engineering Talent Radar
        </h2>

        <p className="mt-2 text-sm text-slate-400">
          Hiring Intelligence Platform
        </p>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        <button className="flex w-full items-center gap-3 rounded-lg bg-slate-800 px-4 py-3 text-left transition hover:bg-slate-700">
          <FaChartLine />
          Dashboard
        </button>

        <button className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-left transition hover:bg-slate-800">
          <FaLightbulb />
          Insights
        </button>

        <button className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-left transition hover:bg-slate-800">
          <FaDatabase />
          Snapshots
        </button>

        <button className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-left transition hover:bg-slate-800">
          <FaCog />
          Settings
        </button>
      </nav>
    </aside>
  );
}

export default Sidebar;