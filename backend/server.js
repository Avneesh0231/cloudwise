import "dotenv/config";
import express from "express";
import cors from "cors";
import healthRoutes from "./routes/health.routes.js";
import scenarioRoutes from "./routes/scenario.routes.js";
import { connectDB } from "./config/db.js";

const app = express();
const port = process.env.PORT || 5000;

app.use(cors(process.env.CORS_ORIGIN ? { origin: process.env.CORS_ORIGIN } : undefined));
app.use(express.json());
app.use("/health", healthRoutes);
app.use("/api", scenarioRoutes);

app.use((req, res) => {
  res.status(404).json({ error: "Not Found" });
});

try {
  await connectDB();
  app.listen(port, () => {
    console.log(`CloudWise backend listening on port ${port}`);
  });
} catch (error) {
  console.error("Failed to start server:", error.message);
  process.exit(1);
}
