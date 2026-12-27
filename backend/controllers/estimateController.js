const { calculateCosts } = require("../services/costCalculator");
const { recommend } = require("../services/recommendationEngine");
const { simulateScaling } = require("../services/scalingSimulator");

function estimate(req, res) {
  const workload = req.body || {};
  const costs = calculateCosts(workload);
  const recommendation = recommend(workload);
  const scaling = simulateScaling(workload);
  res.json({ workload, recommendation, costs, scaling });
}

module.exports = { estimate };
