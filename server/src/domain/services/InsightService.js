const SnapshotRepository = require("../../persistence/SnapshotRepository");

const {
  churnRate,
  velocityIndex,
} = require("../insights");

const {
  withConfidence,
} = require("../confidence");

const HistoricalAnalyticsService = require("./HistoricalAnalyticsService");

class InsightService {
  async getInsights(source = "remoteok") {
    try {
      const snapshots = await SnapshotRepository.getLatestSnapshots(
        source,
        2
      );

      if (snapshots.length < 2) {
        return {
          success: false,
          message:
            "At least two snapshots are required to generate insights.",
        };
      }

      const [todaySnapshot, yesterdaySnapshot] = snapshots;

      const postingChurnRate = churnRate(
        yesterdaySnapshot,
        todaySnapshot
      );

      const hiringVelocityIndex = velocityIndex(
        todaySnapshot.jobCount,
        yesterdaySnapshot.jobCount
      );

      const uniqueCompanies = new Set(
        todaySnapshot.jobs.map((job) => job.company)
      );

      const historicalResult =
        await HistoricalAnalyticsService.getHistoricalAnalytics(
          source
        );

      return {
        success: true,
        source,

        snapshotsCompared: {
          today: todaySnapshot.date,
          yesterday: yesterdaySnapshot.date,
        },

        stats: {
          totalJobs: todaySnapshot.jobCount,
          totalCompanies: uniqueCompanies.size,
          postingChurn: postingChurnRate,
          hiringVelocity: hiringVelocityIndex,
        },

        insights: {
          postingChurnRate: withConfidence(
            postingChurnRate,
            yesterdaySnapshot.jobCount
          ),

          hiringVelocityIndex: withConfidence(
            hiringVelocityIndex,
            todaySnapshot.jobCount
          ),
        },

        recentSnapshots: [
          {
            date: todaySnapshot.date,
            jobCount: todaySnapshot.jobCount,
          },
          {
            date: yesterdaySnapshot.date,
            jobCount: yesterdaySnapshot.jobCount,
          },
        ],

        chartData: snapshots
          .slice()
          .reverse()
          .map((snapshot) => ({
            date: snapshot.date,
            jobCount: snapshot.jobCount,
          })),

        historicalAnalytics:
          historicalResult.historicalAnalytics,
      };
    } catch (error) {
      console.error("Insight Service Error:", error);

      throw new Error(error.message);
    }
  }
}

module.exports = new InsightService();