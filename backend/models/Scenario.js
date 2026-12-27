const mongoose = require("mongoose");

const scenarioSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  workload: { type: mongoose.Schema.Types.Mixed, required: true },
  estimate: { type: mongoose.Schema.Types.Mixed, required: true }
}, { timestamps: true });

module.exports = mongoose.model("Scenario", scenarioSchema);
