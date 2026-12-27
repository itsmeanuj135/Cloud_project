const Scenario = require("../models/Scenario");

async function listScenarios(req, res) {
  const items = await Scenario.find().sort({ createdAt: -1 }).lean();
  res.json(items);
}
async function createScenario(req, res) {
  const { name, workload, estimate } = req.body || {};
  if (!name || !workload || !estimate) {
    return res.status(400).json({ message: "name, workload and estimate are required" });
  }
  const item = await Scenario.create({ name, workload, estimate });
  res.status(201).json(item);
}
async function getScenario(req, res) {
  const item = await Scenario.findById(req.params.id).lean();
  if (!item) return res.status(404).json({ message: "Scenario not found" });
  res.json(item);
}
async function compareScenarios(req, res) {
  const { first, second } = req.query;
  if (!first || !second) return res.status(400).json({ message: "Provide first and second IDs" });
  const items = await Scenario.find({ _id: { $in: [first, second] } }).lean();
  if (items.length !== 2) return res.status(404).json({ message: "Both scenarios must exist" });
  res.json(items);
}

module.exports = { listScenarios, createScenario, getScenario, compareScenarios };
