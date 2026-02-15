import mongoose from "mongoose";

const EmployeeSchema = new mongoose.Schema(
  {
    name: String,
    email: String,
    role: {
      type: String,
      default: "employee",
    },
  },
  { timestamps: true }
);

export default mongoose.models.Employee ||
  mongoose.model("Employee", EmployeeSchema);
