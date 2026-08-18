import mongoose from "mongoose";

const CATEGORIES = [
  "faculty",
  "department",
  "lecture_theatre",
  "hostel",
  "library",
  "administrative",
  "health",
  "religious",
  "sports",
  "food",
  "bank_atm",
  "transportation",
  "student_services",
];

const campusLocationSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    category: { type: String, enum: CATEGORIES, required: true },
    latitude: { type: Number, required: true },
    longitude: { type: Number, required: true },
    description: { type: String, default: "" },
    building: { type: String, default: "" },
    openingHours: { type: String, default: "" },
    photoUrl: { type: String, default: "" },
    // Provenance — never present unverified data as official
    verified: { type: Boolean, default: false },
    source: { type: String, enum: ["official", "community", "unverified"], default: "unverified" },
    lastVerifiedAt: { type: Date },
  },
  { timestamps: true }
);

campusLocationSchema.index({ name: "text", description: "text" });

export const LOCATION_CATEGORIES = CATEGORIES;
export default mongoose.model("CampusLocation", campusLocationSchema);
