/**
 * calculateMovingAverage
 * ----------------------
 * Calculates the average job count across
 * a collection of immutable snapshots.
 *
 * @param {Array<Object>} snapshots
 * @returns {number}
 */

function calculateMovingAverage(snapshots) {
  if (!Array.isArray(snapshots) || snapshots.length === 0) {
    return 0;
  }

  const totalJobs = snapshots.reduce((sum, snapshot) => {
    return sum + snapshot.jobCount;
  }, 0);

  const average = totalJobs / snapshots.length;

  return Number(average.toFixed(2));
}

module.exports = calculateMovingAverage;