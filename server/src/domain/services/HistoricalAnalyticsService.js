const SnapshotRepository = require("../../persistence/SnapshotRepository");

const {
  calculateGrowthRate,
  calculateHiringTrend,
  calculateMovingAverage,
  calculateHiringMomentum,
} = require("../historical");

class HistoricalAnalyticsService {
  async getHistoricalAnalytics(
    source = "remoteok",
    limit = null
  ) {
    try {
      // Repository returns snapshots in descending order
      // (newest → oldest)
      const snapshots =
        await SnapshotRepository.getHistoricalSnapshots(
          source,
          limit
        );

      if (snapshots.length < 2) {
        return {
          success: false,
          source,
          totalSnapshots: snapshots.length,
          message:
            "At least two snapshots are required to generate historical analytics.",
        };
      }

      // Convert into chronological order
      // (oldest → newest)
      const historicalSnapshots =
        snapshots.slice().reverse();

      const historicalAnalytics = {
        growthRate: calculateGrowthRate(
          historicalSnapshots
        ),

        hiringTrend: calculateHiringTrend(
          historicalSnapshots
        ),

        movingAverage: calculateMovingAverage(
          historicalSnapshots
        ),

        hiringMomentum:
          calculateHiringMomentum(
            historicalSnapshots
          ),
      };

      return {
        success: true,
        source,
        totalSnapshots:
          historicalSnapshots.length,
        historicalAnalytics,
      };
    } catch (error) {
      console.error(
        "Historical Analytics Service Error:",
        error
      );

      throw new Error(
        `Failed to generate historical analytics: ${error.message}`
      );
    }
  }
}

module.exports =
  new HistoricalAnalyticsService();