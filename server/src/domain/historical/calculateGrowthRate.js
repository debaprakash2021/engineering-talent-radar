/**
 * calculateGrowthRate
 * -------------------
 * Computes the overall hiring growth rate across
 * a series of immutable snapshots.
 *
 * Formula:
 * ((Latest Job Count - Earliest Job Count) / Earliest Job Count) * 100
 *
 * @param {Array<Object>} snapshots
 * @returns {number}
 */

function calculateGrowthRate(snapshots) {
  if (!Array.isArray(snapshots) || snapshots.length < 2) {
    return 0;
  }

  const earliestSnapshot = snapshots[0];
  const latestSnapshot = snapshots[snapshots.length - 1];

  const earliestJobCount = earliestSnapshot.jobCount;
  const latestJobCount = latestSnapshot.jobCount;

  if (earliestJobCount === 0) {
    return 0;
  }

  const growthRate =
    ((latestJobCount - earliestJobCount) / earliestJobCount) * 100;

  return Number(growthRate.toFixed(2));
}

module.exports = calculateGrowthRate;