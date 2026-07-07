const cron = require("node-cron");

const env = require("../config/env");

const JobIngestionService = require("../ingestion/services/JobIngestionService");

class JobScheduler {
  start() {
    console.log(`
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🕒 Engineering Talent Radar Scheduler
✅ Scheduler Started
📅 Cron Schedule : ${env.cronSchedule}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
`);

    cron.schedule(env.cronSchedule, async () => {
      console.log("\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
      console.log(
        `[Scheduler] Triggered at ${new Date().toLocaleString()}`
      );

      try {
        const result =
          await JobIngestionService.ingestRemoteOkJobs();

        if (result.skipped) {
          console.log(
            "[Scheduler] Snapshot already exists for today."
          );

          console.log(
            `[Scheduler] Existing Snapshot ID: ${result.snapshotId}`
          );

          console.log(
            `[Scheduler] Job Count: ${result.jobCount}`
          );

          console.log(
            "[Scheduler] Ingestion skipped."
          );
        } else {
          console.log(
            "[Scheduler] Snapshot created successfully."
          );

          console.log(
            `[Scheduler] Snapshot ID: ${result.snapshotId}`
          );

          console.log(
            `[Scheduler] Jobs Collected: ${result.jobCount}`
          );
        }

        console.log(
          "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n"
        );
      } catch (error) {
        console.error(
          "[Scheduler] Scheduled ingestion failed:"
        );

        console.error(error.message);

        console.log(
          "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n"
        );
      }
    });
  }
}

module.exports = new JobScheduler();