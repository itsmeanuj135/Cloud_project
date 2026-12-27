// Fictional ABES Cloud rate card and fixed system parameters.
// Keep these values in one place as required by the problem statement.
module.exports = {
  targetUtilisation: 0.70,
  minimumInstances: 1,
  scaleUpDelayHours: 1,
  hoursPerMonth: 720,
  daysPerMonth: 30,
  prices: {
    small: 4,
    medium: 8,
    large: 16,
    reservedDiscount: 0.40,
    paas: 6,
    saasPerUser: 150,
    onPremiseOneTime: 240000,
    onPremiseMonthlyUpkeep: 3000,
    storagePerGbMonth: 2,
    transferPerGb: 5
  },
  capacity: { small: 100, medium: 200, large: 400, paas: 150 }
};
