import mongoose from "mongoose";
import Scenario from "../models/Scenario.js";
import calculatePricing from "../services/pricingEngine.js";
import calculateScaling from "../services/scalingSimulator.js";
import calculateRecommendation from "../services/recommendationEngine.js";

const finiteNonNegative = (value) =>
  typeof value === "number" && Number.isFinite(value) && value >= 0;

const booleanValue = (value) => typeof value === "boolean";

export function validateWorkload(body = {}) {
  const errors = [];
  if (!finiteNonNegative(body.users)) errors.push("users must be a non-negative number");
  if (
    !Array.isArray(body.trafficCurve) ||
    body.trafficCurve.length !== 24 ||
    body.trafficCurve.some((value) => !finiteNonNegative(value))
  ) {
    errors.push("trafficCurve must contain exactly 24 non-negative numbers");
  }
  if (!finiteNonNegative(body.storageGb)) errors.push("storageGb must be a non-negative number");
  if (!finiteNonNegative(body.transferGb)) errors.push("transferGb must be a non-negative number");
  if (!booleanValue(body.needsOsControl)) errors.push("needsOsControl must be a boolean");
  if (!booleanValue(body.onCampusOnly)) errors.push("onCampusOnly must be a boolean");

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const preset = typeof body.preset === "string" ? body.preset.trim() : "";
  if (!name && !preset) errors.push("name or preset is required");

  return { errors, name, preset };
}

export function buildEstimate(workload) {
  const peakRps = Math.max(...workload.trafficCurve);
  const pricing = calculatePricing({
    peakRps,
    users: workload.users,
    storageGb: workload.storageGb,
    transferGb: workload.transferGb
  });
  const recommendations = calculateRecommendation({
    osControl: workload.needsOsControl,
    onCampus: workload.onCampusOnly,
    dataLocation: workload.onCampusOnly ? "on-campus" : "off-campus"
  });
  const elasticity = calculateScaling(workload.trafficCurve);

  return {
    recommendations,
    costBreakdown: pricing,
    elasticitySimulation: elasticity,
    costs: pricing,
    elasticity
  };
}

const workloadFromBody = (body) => ({
  name: typeof body.name === "string" ? body.name.trim() : "",
  preset: typeof body.preset === "string" ? body.preset.trim() : "",
  users: body.users,
  trafficCurve: body.trafficCurve,
  storageGb: body.storageGb,
  transferGb: body.transferGb,
  needsOsControl: body.needsOsControl,
  onCampusOnly: body.onCampusOnly
});

export async function estimate(req, res) {
  const { errors } = validateWorkload(req.body);
  if (errors.length) return res.status(400).json({ error: "Invalid workload", details: errors });

  return res.json(buildEstimate(workloadFromBody(req.body)));
}

export async function createScenario(req, res) {
  const { errors, name, preset } = validateWorkload(req.body);
  if (errors.length) return res.status(400).json({ error: "Invalid workload", details: errors });

  const workload = workloadFromBody(req.body);
  workload.name = name || preset;
  workload.preset = preset;
  const estimate = buildEstimate(workload);
  const scenario = await Scenario.create({ ...workload, estimate });
  const id = scenario._id.toString();
  return res.status(201).json({ id, shareUrl: `/scenario/${id}` });
}

export async function getScenario(req, res) {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ error: "Invalid scenario ID" });
  }
  const scenario = await Scenario.findById(req.params.id);
  if (!scenario) return res.status(404).json({ error: "Scenario not found" });
  return res.json(scenario);
}

export async function compareScenarios(req, res) {
  const ids = [req.body?.id1, req.body?.id2];
  if (ids.some((id) => typeof id !== "string" || !mongoose.isValidObjectId(id))) {
    return res.status(400).json({ error: "id1 and id2 must be valid scenario IDs" });
  }
  const scenarios = await Scenario.find({ _id: { $in: ids } });
  const byId = new Map(scenarios.map((scenario) => [scenario._id.toString(), scenario]));
  if (ids.some((id) => !byId.has(id))) {
    return res.status(404).json({ error: "One or more scenarios not found" });
  }
  return res.json({
    [ids[0]]: byId.get(ids[0]),
    [ids[1]]: byId.get(ids[1])
  });
}
