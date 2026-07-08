const SnapshotRepository = require("../../persistence/SnapshotRepository");

class SnapshotService {
  async getSnapshots(source = "remoteok") {
    try {
      const snapshots =
        await SnapshotRepository.getSnapshotsBySource(source);

      return {
        success: true,

        source,

        totalSnapshots: snapshots.length,

        snapshots: snapshots.map((snapshot) => ({
          id: snapshot._id.toString(),

          date: snapshot.date,

          source: snapshot.source,

          jobCount: snapshot.jobCount,

          createdAt: snapshot.createdAt,
        })),
      };
    } catch (error) {
      console.error("Snapshot Service Error:", error);

      throw new Error(
        `Unable to retrieve snapshots: ${error.message}`
      );
    }
  }
}

module.exports = new SnapshotService();