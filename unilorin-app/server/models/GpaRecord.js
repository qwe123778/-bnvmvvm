import mongoose from "mongoose";

// One saved semester result, used to compute cumulative CGPA across semesters.
const gpaRecordSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    level: { type: String, enum: ["100", "200", "300", "400", "500"], required: true },
    semester: { type: String, enum: ["first", "second"], required: true },
    totalCreditUnits: { type: Number, required: true },
    totalGradePoints: { type: Number, required: true },
    gpa: { type: Number, required: true },
    courses: [
      {
        code: String,
        title: String,
        creditUnit: Number,
        grade: String,
        gradePoint: Number,
      },
    ],
  },
  { timestamps: true }
);

gpaRecordSchema.index({ userId: 1, level: 1, semester: 1 }, { unique: true });

export default mongoose.model("GpaRecord", gpaRecordSchema);
