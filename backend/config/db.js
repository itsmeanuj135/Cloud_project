const mongoose = require("mongoose");

async function connectDB() {
  if (!process.env.MONGODB_URI) {
    console.warn("MONGODB_URI is not set. Scenario persistence is disabled.");
    return false;
  }
  await mongoose.connect(process.env.MONGODB_URI);
  console.log("MongoDB connected");
  return true;
}

module.exports = connectDB;
