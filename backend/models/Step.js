import mongoose from "mongoose";

const stepSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    count: {
      type: Number,
      required: [true, "Step count is required"],
      min: [0, "Step count cannot be negative"],
    },
    date: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

const Step = mongoose.model("Step", stepSchema);
export default Step;
