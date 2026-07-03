require("dotenv").config();

const app = require("./app");
const { connectDatabase } = require("./config/database");

const JobScheduler = require("./scheduler");

const PORT = process.env.PORT || 5000;

async function startServer() {
  try {
    // Connect Database
    await connectDatabase();

    // Start Scheduler
    JobScheduler.start();

    // Start API Server
    app.listen(PORT, () => {
      console.log(`
========================================
🚀 Engineering Talent Radar API Started
🌐 http://localhost:${PORT}
========================================
`);
    });
  } catch (error) {
    console.error("Failed to start server:", error);

    process.exit(1);
  }
}

startServer();