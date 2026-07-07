const SnapshotService = require("../domain/services/SnapshotService");

class SnapshotController {
  async getSnapshots(req, res) {
    try {
      const source = req.query.source || "remoteok";

      const snapshots =
        await SnapshotService.getSnapshots(source);

      return res.status(200).json(snapshots);
    } catch (error) {
      console.error("Snapshot Controller Error:", error);

      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }
}

module.exports = new SnapshotController();