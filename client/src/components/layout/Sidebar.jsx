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
    <aside className="flex w-64 flex-col bg-slate-950 text-white">
      <div className="border-b border-slate-800 p-6">
        <h2 className="text-3xl font-bold leading-tight">
          Engineering Talent Radar
        </h2>

        <p className="mt-2 text-sm text-slate-400">
          Hiring Intelligence Platform
        </p>
      </div>

      <nav className="flex-1 space-y-2 p-4">
        {navigationItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === "/"}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-4 py-3 font-medium transition ${
                isActive
                  ? "bg-slate-800 text-white"
                  : "text-slate-300 hover:bg-slate-800 hover:text-white"
              }`
            }
          >
            <span className="text-lg">{item.icon}</span>

            <span>{item.name}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;