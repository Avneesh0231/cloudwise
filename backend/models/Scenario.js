import mongoose from "mongoose";

const scenarioSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    preset: { type: String, trim: true, default: "" },
    users: { type: Number, required: true, min: 0 },
    trafficCurve: {
      type: [Number],
      required: true,
      validate: {
        validator: (values) => values.length === 24,
        message: "trafficCurve must contain 24 hourly values"
      }
    },
    storageGb: { type: Number, required: true, min: 0 },
    transferGb: { type: Number, required: true, min: 0 },
    needsOsControl: { type: Boolean, required: true },
    onCampusOnly: { type: Boolean, required: true },
    estimate: { type: mongoose.Schema.Types.Mixed }
  },
  { timestamps: true }
);

export default mongoose.model("Scenario", scenarioSchema);
