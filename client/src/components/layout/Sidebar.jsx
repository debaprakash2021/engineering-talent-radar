import {
  FaChartLine,
  FaLightbulb,
  FaDatabase,
  FaCog,
} from "react-icons/fa";

import { NavLink } from "react-router-dom";

const navigationItems = [
  {
    name: "Dashboard",
    path: "/",
    icon: <FaChartLine />,
  },
  {
    name: "Insights",
    path: "/insights",
    icon: <FaLightbulb />,
  },
  {
    name: "Snapshots",
    path: "/snapshots",
    icon: <FaDatabase />,
  },
  {
    name: "Settings",
    path: "/settings",
    icon: <FaCog />,
  },
];

function Sidebar() {
  return (
    <aside className="flex w-64 flex-col border-r border-slate-800 bg-slate-950 text-white">
      <div className="border-b border-slate-800 px-6 py-8">
        <h2 className="text-2xl font-bold leading-tight">
          Engineering
          <br />
          Talent Radar
        </h2>

        <p className="mt-2 text-sm text-slate-400">
          Hiring Intelligence Platform
        </p>

        <div className="mt-4 inline-flex rounded-full bg-slate-800 px-3 py-1 text-xs font-medium text-slate-300">
          v1.0
        </div>
      </div>

      <nav className="flex-1 space-y-2 p-4">
        {navigationItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === "/"}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-4 py-3 font-medium transition-all duration-200 ${
                isActive
                  ? "bg-slate-800 text-white shadow"
                  : "text-slate-300 hover:bg-slate-800 hover:text-white"
              }`
            }
          >
            <span className="text-lg">{item.icon}</span>
            <span>{item.name}</span>
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-slate-800 p-4">
        <div className="rounded-lg bg-slate-900 p-3">
          <p className="text-xs uppercase tracking-wide text-slate-500">
            Status
          </p>

          <p className="mt-1 text-sm font-medium text-emerald-400">
            ● Connected
          </p>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;