const InsightService = require("../domain/services/InsightService");

class InsightController {
  async getInsights(req, res) {
    try {
      const source = req.query.source || "remoteok";

      const range =
        req.query.range !== undefined
          ? Number(req.query.range)
          : null;

      const insights = await InsightService.getInsights(
        source,
        range
      );

      return res.status(200).json(insights);
    } catch (error) {
      console.error("Insight Controller Error:", error);

      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }
}

module.exports = new InsightController();