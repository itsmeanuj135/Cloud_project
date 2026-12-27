
const C = require("../config/constants");

function simulateScaling(workload = {}) {

  const traffic = Array.isArray(workload.traffic) &&
    workload.traffic.length === 24
    ? workload.traffic.map(v => Math.max(0, Number(v) || 0))
    : Array(24).fill(Math.max(0, Number(workload.peakRps) || 0));

  const capacity = C.capacity.small * C.targetUtilisation;

  const required = traffic.map(rps =>
    Math.max(
      C.minimumInstances,
      Math.ceil(rps / capacity)
    )
  );

  const peakInstances = Math.max(...required);

  let available = C.minimumInstances;
  let pending = [];

  const hours = traffic.map((rps, hour) => {

    // Apply scaling changes scheduled for this hour.
    if (pending.length > 0) {
      available = pending.shift();
    }

    const needed = required[hour];
    const servedInstances = available;
    const breach = servedInstances < needed;

    // Schedule required capacity after configured delay.
    pending.push(needed);

    return {
      hour,
      requestsPerSecond: rps,
      requiredInstances: needed,
      servedInstances,
      fixedInstances: peakInstances,
      slaBreach: breach
    };
  });

  const fixedHours = peakInstances * 24;

  const requiredHours = required.reduce(
    (sum, value) => sum + value, 0
  );

  const elasticHours = hours.reduce(
    (sum, h) => sum + h.servedInstances, 0
  );

  const wastePercent = fixedHours === 0 ? 0 :
    ((fixedHours - requiredHours) / fixedHours) * 100;

  const fixedCost = fixedHours * C.prices.small;
  const elasticCost = elasticHours * C.prices.small;

  return {
    hours,
    peakInstances,
    fixedProvisioning: peakInstances,
    overProvisioningWastePercent:
      Number(Math.max(0, wastePercent).toFixed(2)),
    moneySaved:
      Number(Math.max(0, fixedCost - elasticCost).toFixed(2)),
    slaBreachHours: hours
      .filter(h => h.slaBreach)
      .map(h => h.hour)
  };
}

module.exports = { simulateScaling };
