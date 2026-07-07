function getEnvVariable(key, defaultValue = null) {
  const value = process.env[key] || defaultValue;

  if (value === null || value === undefined || value === "") {
    throw new Error(`Missing required environment variable: ${key}`);
  }

  return value;
}

const env = {
  nodeEnv: getEnvVariable("NODE_ENV", "development"),

  port: Number(getEnvVariable("PORT", 5000)),

  mongoUri: getEnvVariable("MONGODB_URI"),

  databaseName: getEnvVariable("DB_NAME"),

  cronSchedule: getEnvVariable(
    "CRON_SCHEDULE",
    "0 0 * * *"
  ),
};

module.exports = env;