const RemoteOkAdapter = require("../adapters/RemoteOkAdapter");
const SnapshotRepository = require("../../persistence/SnapshotRepository");

class JobIngestionService {
  constructor() {
    this.remoteOkAdapter = new RemoteOkAdapter();
  }

  async ingestRemoteOkJobs() {
    try {
      const today = new Date().toISOString().split("T")[0];

      // Check whether today's snapshot already exists
      const existingSnapshot =
        await SnapshotRepository.getSnapshotByDate(
          "remoteok",
          today
        );

      if (existingSnapshot) {
        return {
          success: true,
          skipped: true,
          message: "Today's snapshot already exists.",
          snapshotId: existingSnapshot._id,
          jobCount: existingSnapshot.jobCount,
        };
      }

      // Fetch and normalize jobs
      const jobs = await this.remoteOkAdapter.fetchJobs();

      // Save immutable snapshot
      const snapshotId =
        await SnapshotRepository.saveSnapshot(
          "remoteok",
          jobs
        );

      return {
        success: true,
        skipped: false,
        source: "remoteok",
        snapshotId,
        jobCount: jobs.length,
        jobs,
      };
    } catch (error) {
      console.error("Job Ingestion Error:", error);

      throw new Error(error.message);
    }
  }
}

module.exports = new JobIngestionService();