import { Router } from "express";
import {
  estimate,
  createScenario,
  getScenario,
  compareScenarios
} from "../controllers/scenario.controller.js";

const router = Router();

router.post("/estimate", estimate);
router.post("/scenarios/compare", compareScenarios);
router.post("/scenarios", createScenario);
router.get("/scenarios/:id", getScenario);

export default router;
