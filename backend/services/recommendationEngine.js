import config from "../config/cloudwise.config.js";

const text = (value) => String(value ?? "").trim().toLowerCase();
const boolean = (value) =>
  value === true ||
  value === "true" ||
  value === "yes" ||
  value === "y" ||
  value === 1;

const hasPhrase = (value, phrases) =>
  phrases.some((phrase) => new RegExp(`\\b${phrase.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i").test(value));

export function calculateRecommendation(input = {}) {
  const location = text(input.dataLocation ?? input.location);
  const servicePref = text(input.servicePreference);

  const offCampus = hasPhrase(location, ["off-campus", "off campus"]);
  const onCampus =
    !offCampus &&
    (boolean(input.onCampus ?? input.on_campus) ||
      hasPhrase(location, ["on-campus", "on campus", "campus", "onprem", "on-premise"]));

  const osControl = boolean(input.osControl ?? input.controlOverOS ?? input.customOS);
  const standardized = boolean(input.standardized ?? input.offTheShelf);
  const hybrid =
    boolean(input.hybrid) ||
    hasPhrase(location, ["hybrid", "burst", "both"]);
  const sensitive =
    !hasPhrase(location, ["public", "non-sensitive"]) &&
    hasPhrase(location, ["sensitive", "regulated", "confidential", "restricted"]);

  const reasons = [];

  let serviceModel;
  if (osControl) {
    serviceModel = "IaaS";
    reasons.push("Operating-system level control requires IaaS.");
  } else if (standardized) {
    serviceModel = "SaaS";
    reasons.push("Standardized, off-the-shelf requirements are best served by SaaS.");
  } else if (
    boolean(input.noInfrastructureManagement) ||
    hasPhrase(servicePref, ["paas", "platform", "developer"])
  ) {
    serviceModel = "PaaS";
    reasons.push("Managed runtime with minimal server upkeep fits PaaS.");
  } else {
    serviceModel = "PaaS";
    reasons.push("PaaS is the default for custom web workloads without OS-level requirements.");
  }

  let deploymentModel;
  if (onCampus && (hybrid || hasPhrase(location, ["cloud", "burst"]))) {
    deploymentModel = "Hybrid";
    reasons.push("On-campus data with cloud-bursting needs points to a Hybrid deployment.");
  } else if (onCampus || sensitive) {
    deploymentModel = "Private";
    reasons.push("On-campus or sensitive data constraints point to a Private deployment.");
  } else {
    deploymentModel = "Public";
    reasons.push("No on-campus or sensitive-data restriction allows a Public deployment.");
  }

  return {
    serviceModel,
    deploymentModel,
    reasons,
    humanReadableReasons: reasons.join(" "),
    configSnapshot: {
      targetUtilisation: config.targetUtilisation,
      monthHours: config.monthHours
    }
  };
}

export const recommendationEngine = calculateRecommendation;
export default calculateRecommendation;