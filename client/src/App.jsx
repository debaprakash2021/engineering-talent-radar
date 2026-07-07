import { BrowserRouter, Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Insights from "./pages/Insights";
import Snapshots from "./pages/Snapshots";
import Settings from "./pages/Settings";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Dashboard */}
        <Route path="/" element={<Dashboard />} />

        {/* Analytics */}
        <Route
          path="/insights"
          element={<Insights />}
        />

        {/* Historical Snapshots */}
        <Route
          path="/snapshots"
          element={<Snapshots />}
        />

        {/* Application Settings */}
        <Route
          path="/settings"
          element={<Settings />}
        />

        {/* 404 */}
        <Route
          path="*"
          element={<NotFound />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;