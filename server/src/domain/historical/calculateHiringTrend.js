/**
 * calculateHiringTrend
 * --------------------
 * Determines the overall hiring trend from a series
 * of immutable snapshots.
 *
 * Possible Results:
 * - UP
 * - DOWN
 * - STABLE
 *
 * @param {Array<Object>} snapshots
 * @returns {string}
 */

function calculateHiringTrend(snapshots) {
  if (!Array.isArray(snapshots) || snapshots.length < 2) {
    return "STABLE";
  }

  const earliestSnapshot = snapshots[0];
  const latestSnapshot = snapshots[snapshots.length - 1];

  const earliestJobCount = earliestSnapshot.jobCount;
  const latestJobCount = latestSnapshot.jobCount;

  if (earliestJobCount === 0) {
    return "STABLE";
  }

  const percentageChange =
    ((latestJobCount - earliestJobCount) / earliestJobCount) * 100;

  if (percentageChange > 5) {
    return "UP";
  }

  if (percentageChange < -5) {
    return "DOWN";
  }

  return "STABLE";
}

module.exports = calculateHiringTrend;