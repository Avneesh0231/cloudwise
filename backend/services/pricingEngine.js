import config from "../config/cloudwise.config.js";

const nonNegativeNumber = (value, fallback = 0) => {
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : fallback;
};

function vmInstances(peakRps) {
  const vms = [
    ["vmSmall", config.vmSmall],
    ["vmMedium", config.vmMedium],
    ["vmLarge", config.vmLarge]
  ];
  const vm = vms.find(([, details]) => peakRps <= details.rps);
  if (vm) return { name: vm[0], ...vm[1], instances: 1 };

  const largest = vms[vms.length - 1][1];
  return {
    name: "vmLarge",
    ...largest,
    instances: Math.max(1, Math.ceil(peakRps / largest.rps))
  };
}

export function calculatePricing(input = {}) {
  const peakRps = nonNegativeNumber(input.peakRps ?? input.peakRequestsPerSecond, 0);
  const storageGb = nonNegativeNumber(input.storageGb, 0);
  const users = nonNegativeNumber(input.users, 0);
  const transferGb = nonNegativeNumber(input.transferGb ?? input.transferOutGb, 0);

  const storageCost = storageGb * config.storagePerGbMonth;
  const transferCost = transferGb * config.transferOutPerGb;

  const selectedVm = vmInstances(peakRps);
  const onDemandCompute =
    selectedVm.instances * selectedVm.price * config.monthHours;
  const reservedCompute =
    selectedVm.instances *
    selectedVm.price *
    (1 - config.reservedDiscount) *
    config.monthHours;

  const paasInstances = Math.max(1, Math.ceil(peakRps / config.paas.rps));
  const paasCompute = paasInstances * config.paas.price * config.monthHours;
  const saasCompute = users * config.saasPerUserMonth;
  const onPremCompute =
    config.onPrem.capex / config.onPrem.months + config.onPrem.opexMonth;

  const breakdown = (compute) => ({
    compute,
    storage: storageCost,
    transfer: transferCost,
    total: compute + storageCost + transferCost
  });

  return {
    onDemandIaas: breakdown(onDemandCompute),
    reservedIaas: breakdown(reservedCompute),
    paas: breakdown(paasCompute),
    saas: { compute: saasCompute, storage: 0, transfer: 0, total: saasCompute },
    onPrem: breakdown(onPremCompute),
    vm: { name: selectedVm.name, instances: selectedVm.instances }
  };
}

export const pricingEngine = calculatePricing;
export default calculatePricing;