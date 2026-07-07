require("dotenv").config();

const app = require("./app");

const env = require("./config/env");

const { connectDatabase } = require("./config/database");

const JobScheduler = require("./scheduler");

async function startServer() {
  try {
    // Connect Database
    await connectDatabase();

    // Start Background Scheduler
    JobScheduler.start();

    // Start Express Server
    app.listen(env.port, () => {
      console.log(`
========================================
🚀 Engineering Talent Radar API Started
🌍 Environment : ${env.nodeEnv}
🌐 URL         : http://localhost:${env.port}
========================================
`);
    });
  } catch (error) {
    console.error("❌ Failed to start server");
    console.error(error);

    process.exit(1);
  }
}

startServer();