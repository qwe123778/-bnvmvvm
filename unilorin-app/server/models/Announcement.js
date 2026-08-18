import mongoose from "mongoose";

const announcementSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    category: {
      type: String,
      enum: [
        "university",
        "faculty",
        "department",
        "academic",
        "examination",
        "registration",
        "accommodation",
        "events",
        "emergency",
      ],
      required: true,
    },
    source: { type: String, enum: ["official", "community", "unverified"], default: "official" },
    verified: { type: Boolean, default: false },
    important: { type: Boolean, default: false },
    attachmentUrl: { type: String, default: "" },
    publishedAt: { type: Date, default: Date.now },
    expiresAt: { type: Date },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true }
);

export default mongoose.model("Announcement", announcementSchema);
