import mongoose from "mongoose";

const courseSchema = new mongoose.Schema(
  {
    departmentId: { type: mongoose.Schema.Types.ObjectId, ref: "Department" },
    code: { type: String, required: true, trim: true, uppercase: true },
    title: { type: String, required: true },
    creditUnit: { type: Number, required: true, min: 1, max: 6 },
    level: { type: String, enum: ["100", "200", "300", "400", "500"], required: true },
    semester: { type: String, enum: ["first", "second"], required: true },
  },
  { timestamps: true }
);

courseSchema.index({ code: 1, level: 1, semester: 1 }, { unique: false });

export default mongoose.model("Course", courseSchema);
