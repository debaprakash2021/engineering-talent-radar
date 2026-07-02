/**
 * --------------------------------------------------------
 * Confidence Metadata
 * --------------------------------------------------------
 *
 * Wraps every computed insight with metadata
 * describing its reliability.
 *
 * Returns:
 * {
 *   value,
 *   sampleSize,
 *   confidence,
 *   computedAt
 * }
 * --------------------------------------------------------
 */

function withConfidence(value, sampleSize) {
  let confidence = "LOW";

  if (sampleSize >= 50) {
    confidence = "HIGH";
  } else if (sampleSize >= 15) {
    confidence = "MEDIUM";
  }

  return {
    value,
    sampleSize,
    confidence,
    computedAt: new Date().toISOString(),
  };
}

module.exports = withConfidence;