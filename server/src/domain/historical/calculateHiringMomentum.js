/**
 * calculateHiringMomentum
 * -----------------------
 * Calculates the average percentage change in hiring
 * between consecutive snapshots.
 *
 * Example:
 *
 * 100 -> 110 (+10%)
 * 110 -> 121 (+10%)
 * 121 -> 118 (-2.48%)
 *
 * Momentum = (10 + 10 - 2.48) / 3
 *
 * @param {Array<Object>} snapshots
 * @returns {number}
 */

function calculateHiringMomentum(snapshots) {
  if (!Array.isArray(snapshots) || snapshots.length < 2) {
    return 0;
  }

  let totalPercentageChange = 0;
  let comparisons = 0;

  for (let i = 1; i < snapshots.length; i++) {
    const previousJobCount = snapshots[i - 1].jobCount;
    const currentJobCount = snapshots[i].jobCount;

    if (previousJobCount === 0) {
      continue;
    }

    const percentageChange =
      ((currentJobCount - previousJobCount) / previousJobCount) * 100;

    totalPercentageChange += percentageChange;
    comparisons++;
  }

  if (comparisons === 0) {
    return 0;
  }

  const momentum = totalPercentageChange / comparisons;

  return Number(momentum.toFixed(2));
}

module.exports = calculateHiringMomentum;