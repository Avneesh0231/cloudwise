import { Router } from "express";

const router = Router();

router.get("/", (req, res) => {
  res.json({
    roll_no: "2500320100357",
    problem: 2,
    commit: process.env.GIT_COMMIT_SHA || "dev"
  });
});

export default router;
