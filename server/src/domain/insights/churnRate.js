/**
 * --------------------------------------------------------
 * Posting Churn Rate
 * --------------------------------------------------------
 *
 * Measures how many job postings disappeared
 * between yesterday's snapshot and today's snapshot.
 *
 * Formula:
 *
 * removedJobs / yesterdayJobs
 *
 * Returns:
 * number between 0 and 1
 * --------------------------------------------------------
 */

function churnRate(yesterdaySnapshot, todaySnapshot) {
  if (!yesterdaySnapshot || !todaySnapshot) {
    return null;
  }

  const yesterdayJobs = yesterdaySnapshot.jobs || [];
  const todayJobs = todaySnapshot.jobs || [];

  if (yesterdayJobs.length === 0) {
    return null;
  }

  const yesterdayIds = new Set(
    yesterdayJobs.map((job) => job.id)
  );

  const todayIds = new Set(
    todayJobs.map((job) => job.id)
  );

  let removedJobs = 0;

  for (const id of yesterdayIds) {
    if (!todayIds.has(id)) {
      removedJobs++;
    }
  }

  return removedJobs / yesterdayIds.size;
}

module.exports = churnRate;