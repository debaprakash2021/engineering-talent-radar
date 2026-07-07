const { MongoClient } = require("mongodb");

const env = require("./env");

const client = new MongoClient(env.mongoUri);

let database = null;

async function connectDatabase() {
  try {
    await client.connect();

    database = client.db(env.databaseName);

    console.log("✅ Connected to MongoDB");
  } catch (error) {
    console.error("❌ MongoDB Connection Failed");
    console.error(error);

    process.exit(1);
  }
}

function getDatabase() {
  if (!database) {
    throw new Error("Database has not been initialized.");
  }

  return database;
}

module.exports = {
  connectDatabase,
  getDatabase,
};