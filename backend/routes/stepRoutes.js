import express from "express";
import { addSteps, getSteps } from "../controllers/stepController.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

// @route   POST /api/steps
// @desc    Add steps
// @access  Private
router.post("/", protect, addSteps);

// @route   GET /api/steps
// @desc    Get user's step history
// @access  Private
router.get("/", protect, getSteps);

export default router;
