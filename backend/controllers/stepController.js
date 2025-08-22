import Step from "../models/Step.js";
import User from "../models/User.js";
import { z } from "zod";
import { stepSchema } from "../utils/validate.js";

export const addSteps = async (req, res) => {
  try {
    const { count } = stepSchema.parse(req.body);

    const step = await Step.create({
      user: req.user.id,
      count,
      date: new Date(),
    });

    res.status(201).json({ message: "Steps added successfully", step });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ errors: error.errors.map(e => e.message) });
    }
    res.status(500).json({ error: "Server error" });
  }
};

export const getSteps = async (req, res) => {
  try {
    const steps = await Step.find({ user: req.user.id }).sort({ date: -1 });
    res.status(200).json({ steps });
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
};
