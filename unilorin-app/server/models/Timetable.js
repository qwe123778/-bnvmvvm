import mongoose from "mongoose";

const timetableEntrySchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    courseCode: { type: String, required: true, trim: true, uppercase: true },
    courseTitle: { type: String, default: "" },
    venue: { type: String, default: "" },
    day: {
      type: String,
      enum: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      required: true,
    },
    startTime: { type: String, required: true }, // "09:00"
    endTime: { type: String, required: true }, // "11:00"
    lecturer: { type: String, default: "" },
  },
  { timestamps: true }
);

export default mongoose.model("TimetableEntry", timetableEntrySchema);
