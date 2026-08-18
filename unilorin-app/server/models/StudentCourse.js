import mongoose from "mongoose";

// A student's personal tracked course entry. Can reference a catalog Course,
// or be entered freeform (courseCode/title/creditUnit) if not in the catalog yet.
const studentCourseSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    courseId: { type: mongoose.Schema.Types.ObjectId, ref: "Course" },
    courseCode: { type: String, required: true, trim: true, uppercase: true },
    courseTitle: { type: String, required: true },
    creditUnit: { type: Number, required: true, min: 1, max: 6 },
    lecturerName: { type: String, default: "" },
    level: { type: String, enum: ["100", "200", "300", "400", "500"], required: true },
    semester: { type: String, enum: ["first", "second"], required: true },
    status: {
      type: String,
      enum: ["registered", "in_progress", "completed"],
      default: "registered",
    },
    grade: { type: String, enum: ["A", "B", "C", "D", "E", "F", null], default: null },
  },
  { timestamps: true }
);

export default mongoose.model("StudentCourse", studentCourseSchema);
