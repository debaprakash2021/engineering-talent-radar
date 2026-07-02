/**
 * --------------------------------------------------------
 * Hiring Velocity Index
 * --------------------------------------------------------
 *
 * Measures hiring growth
 * between two consecutive periods.
 *
 * Formula:
 *
 * (currentWeek - previousWeek)
 * ----------------------------
 *      previousWeek
 *
 * Returns:
 * Positive -> Growth
 * Negative -> Decline
 * Zero     -> No change
 * Null     -> New entrant / insufficient history
 * --------------------------------------------------------
 */

function velocityIndex(currentWeekPostings, previousWeekPostings) {
  if (
    currentWeekPostings == null ||
    previousWeekPostings == null
  ) {
    return null;
  }

  if (previousWeekPostings === 0) {
    return null;
  }

  return (
    currentWeekPostings - previousWeekPostings
  ) / previousWeekPostings;
}

module.exports = velocityIndex;