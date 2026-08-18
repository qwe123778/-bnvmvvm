import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true, select: false },
    university: { type: String, default: "UNILORIN" },
    faculty: { type: mongoose.Schema.Types.ObjectId, ref: "Faculty" },
    department: { type: mongoose.Schema.Types.ObjectId, ref: "Department" },
    level: { type: String, enum: ["100", "200", "300", "400", "500", "N/A"], default: "N/A" },
    gender: { type: String, enum: ["male", "female", "prefer_not_to_say"], default: "prefer_not_to_say" },
    matricNumber: { type: String, select: false }, // private, never exposed publicly
    profileImage: { type: String, default: "" },
    role: {
      type: String,
      enum: ["student", "moderator", "content_admin", "super_admin"],
      default: "student",
    },
    onboarding: {
      isNewStudent: { type: Boolean, default: true },
      completedSteps: [{ type: String }], // step keys marked done
    },
    privacy: {
      showProfileToOthers: { type: Boolean, default: true },
      showGpaToOthers: { type: Boolean, default: false },
    },
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);
