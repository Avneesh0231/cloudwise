import config from "../config/cloudwise.config.js";

const number = (value, fallback) =>
  Number.isFinite(Number(value)) ? Number(value) : fallback;

export function calculateScaling(load = [], options = {}) {
  const capacity = number(options.instanceRps ?? options.capacityRps, config.vmSmall.rps);
  const targetUtilisation = number(options.targetUtilisation, config.targetUtilisation);
  const minInstances = number(options.minInstances, config.minInstances);
  const scaleUpDelayHours = number(options.scaleUpDelayHours, config.scaleUpDelayHours);
  const instancePrice = number(options.instancePrice, config.vmSmall.price);
  const sourceLoad = Array.isArray(load) ? load : [];
  if (sourceLoad.length === 0) {
    throw new TypeError("load must contain hourly RPS values");
  }
  const normalizedLoad = sourceLoad
    .slice(0, 24)
    .map((rps) => Math.max(0, number(rps, 0)));
  const finalRps = normalizedLoad[normalizedLoad.length - 1] ?? 0;
  const hourlyLoad = Array.from(
    { length: 24 },
    (_, hour) => normalizedLoad[hour] ?? finalRps
  );
  let active = minInstances;
  const scheduledScaleUps = new Map();
  const hourly = hourlyLoad.map((rps, hour) => {
    if (scheduledScaleUps.has(hour)) {
      active = Math.max(active, scheduledScaleUps.get(hour));
      scheduledScaleUps.delete(hour);
    }
    const needed = Math.max(
      minInstances,
      Math.ceil(rps / (capacity * targetUtilisation))
    );

    if (needed > active) {
      const scaleUpHour = hour + scaleUpDelayHours;
      scheduledScaleUps.set(
        scaleUpHour,
        Math.max(scheduledScaleUps.get(scaleUpHour) ?? 0, needed)
      );
    } else if (needed < active) {
      active = Math.max(minInstances, needed);
    }

    return { hour, rps, needed, active };
  });

  const slaBreaches = hourly.filter((point) =>
    point.active < point.needed
  ).length;
  const overProvisioned = hourly.reduce((sum, point) =>
    sum + Math.max(0, point.active - point.needed), 0
  );
  const overProvisioningPercent =
    hourly.length === 0
      ? 0
      : (overProvisioned / (hourly.reduce((sum, point) => sum + point.needed, 0) || 1)) * 100;

  const fixedInstances = Math.max(
    minInstances,
    ...hourlyLoad.map((rps) => Math.ceil(rps / (capacity * targetUtilisation)))
  );
  const daysPerMonth = config.monthHours / 24;
  const fixedPeakCost = fixedInstances * instancePrice * config.monthHours;
  const dynamicCost = hourly.reduce(
    (sum, point) => sum + point.active * instancePrice * daysPerMonth,
    0
  );
  const savingsVsFixedPeak = fixedPeakCost - dynamicCost;

  return {
    hourly,
    neededVsActive: hourly.map((point) => ({
      hour: point.hour,
      needed: point.needed,
      active: point.active
    })),
    neededInstances: hourly.map((point) => point.needed),
    activeInstances: hourly.map((point) => point.active),
    slaBreachHours: slaBreaches,
    slaBreaches,
    overProvisioningPercent,
    overProvisioning: overProvisioningPercent,
    savingsVsFixedPeak,
    savingsPercent: fixedPeakCost === 0 ? 0 : (savingsVsFixedPeak / fixedPeakCost) * 100,
    fixedPeakInstances: fixedInstances
  };
}

export const scalingSimulator = calculateScaling;
export default calculateScaling;