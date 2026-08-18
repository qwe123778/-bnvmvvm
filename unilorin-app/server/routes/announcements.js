import { Router } from "express";
import Announcement from "../models/Announcement.js";
import { requireAuth } from "../middleware/auth.js";
import { requireRole } from "../middleware/roleCheck.js";

const router = Router();

// GET /api/announcements?category=&important=true&page=1&limit=10
router.get("/", async (req, res, next) => {
  try {
    const { category, important, page = 1, limit = 10 } = req.query;
    const filter = {};
    if (category) filter.category = category;
    if (important === "true") filter.important = true;

    const skip = (Number(page) - 1) * Number(limit);
    const [announcements, total] = await Promise.all([
      Announcement.find(filter).sort({ important: -1, publishedAt: -1 }).skip(skip).limit(Number(limit)),
      Announcement.countDocuments(filter),
    ]);

    res.json({ announcements, total, page: Number(page), limit: Number(limit) });
  } catch (err) {
    next(err);
  }
});

// GET /api/announcements/:id
router.get("/:id", async (req, res, next) => {
  try {
    const announcement = await Announcement.findById(req.params.id);
    if (!announcement) return res.status(404).json({ error: "No announcements available." });
    res.json({ announcement });
  } catch (err) {
    next(err);
  }
});

// POST /api/announcements — content_admin+
router.post("/", requireAuth, requireRole("content_admin", "super_admin"), async (req, res, next) => {
  try {
    const announcement = await Announcement.create({ ...req.body, createdBy: req.user._id });
    res.status(201).json({ announcement });
  } catch (err) {
    next(err);
  }
});

// DELETE /api/announcements/:id — content_admin+
router.delete("/:id", requireAuth, requireRole("content_admin", "super_admin"), async (req, res, next) => {
  try {
    await Announcement.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch (err) {
    next(err);
  }
});

export default router;
