import mongoose from "mongoose";

const serviceSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    category: { type: String, required: true }, // e.g. Library, ICT, Health Centre, Bookshop
    description: { type: String, default: "" },
    openingHours: { type: String, default: "" },
    contact: { type: String, default: "" },
    locationId: { type: mongoose.Schema.Types.ObjectId, ref: "CampusLocation" },
    verified: { type: Boolean, default: false },
    lastVerifiedAt: { type: Date },
  },
  { timestamps: true }
);

export default mongoose.model("Service", serviceSchema);
