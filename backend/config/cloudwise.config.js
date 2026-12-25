export default {
  targetUtilisation: 0.70,
  minInstances: 1,
  scaleUpDelayHours: 1,
  monthHours: 720,
  vmSmall: { price: 4, rps: 100 },
  vmMedium: { price: 8, rps: 200 },
  vmLarge: { price: 16, rps: 400 },
  reservedDiscount: 0.40,
  paas: { price: 6, rps: 150 },
  saasPerUserMonth: 150,
  onPrem: { capex: 240000, months: 36, opexMonth: 3000, rps: 400 },
  storagePerGbMonth: 2,
  transferOutPerGb: 5
};
