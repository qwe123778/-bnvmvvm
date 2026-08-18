import { Router } from "express";
import CampusLocation from "../models/CampusLocation.js";
import { requireAuth } from "../middleware/auth.js";
import { requireRole } from "../middleware/roleCheck.js";

const router = Router();

// GET /api/campus-locations?category=faculty&q=engineering
router.get("/", async (req, res, next) => {
  try {
    const { category, q } = req.query;
    const filter = {};
    if (category) filter.category = category;
    if (q) filter.$text = { $search: q };

    const locations = await CampusLocation.find(filter).limit(100);
    res.json({ locations });
  } catch (err) {
    next(err);
  }
});

// GET /api/campus-locations/:id
router.get("/:id", async (req, res, next) => {
  try {
    const location = await CampusLocation.findById(req.params.id);
    if (!location) return res.status(404).json({ error: "We couldn't find that location." });
    res.json({ location });
  } catch (err) {
    next(err);
  }
});

// POST /api/campus-locations — content_admin+ (spec: only admins add verified locations)
router.post("/", requireAuth, requireRole("content_admin", "super_admin"), async (req, res, next) => {
  try {
    const location = await CampusLocation.create({
      ...req.body,
      lastVerifiedAt: req.body.verified ? new Date() : undefined,
    });
    res.status(201).json({ location });
  } catch (err) {
    next(err);
  }
});

// PATCH /api/campus-locations/:id — content_admin+
router.patch("/:id", requireAuth, requireRole("content_admin", "super_admin"), async (req, res, next) => {
  try {
    const updates = { ...req.body };
    if (updates.verified) updates.lastVerifiedAt = new Date();
    const location = await CampusLocation.findByIdAndUpdate(req.params.id, updates, { new: true });
    if (!location) return res.status(404).json({ error: "We couldn't find that location." });
    res.json({ location });
  } catch (err) {
    next(err);
  }
});

export default router;
