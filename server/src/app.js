const express = require("express");
const cors = require("cors");

const jobRoutes = require("./api/routes/job.routes");
const insightRoutes = require("./routes/insight.routes");
const snapshotRoutes = require("./routes/snapshot.routes");

const app = express();

/* --------------------------------------------------
 * Application Configuration
 * -------------------------------------------------- */

app.disable("x-powered-by");

/* --------------------------------------------------
 * Global Middlewares
 * -------------------------------------------------- */

app.use(cors());

app.use(express.json());

app.use(
  express.urlencoded({
    extended: true,
  })
);

/* --------------------------------------------------
 * Health Check
 * -------------------------------------------------- */

app.get("/api/health", (req, res) => {
  return res.status(200).json({
    success: true,
    message: "Engineering Talent Radar API is running",
    timestamp: new Date().toISOString(),
  });
});

/* --------------------------------------------------
 * API Routes
 * -------------------------------------------------- */

app.use("/api/jobs", jobRoutes);

app.use("/api/v1/insights", insightRoutes);

app.use("/api/v1/snapshots", snapshotRoutes);

/* --------------------------------------------------
 * 404 Handler
 * -------------------------------------------------- */

app.use((req, res) => {
  return res.status(404).json({
    success: false,
    message: "Route not found.",
  });
});

/* --------------------------------------------------
 * Global Error Handler
 * -------------------------------------------------- */

app.use((err, req, res, next) => {
  console.error(err);

  return res.status(err.status || 500).json({
    success: false,
    message:
      err.message || "Internal Server Error",
  });
});

module.exports = app;