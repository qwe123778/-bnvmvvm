import { Router } from "express";
import User from "../models/User.js";
import Announcement from "../models/Announcement.js";
import CampusLocation from "../models/CampusLocation.js";
import { requireAuth } from "../middleware/auth.js";
import { requireRole } from "../middleware/roleCheck.js";

const router = Router();

// Everything under /api/admin requires at least moderator
router.use(requireAuth, requireRole("moderator", "content_admin", "super_admin"));

// GET /api/admin/stats — quick overview for the admin dashboard
router.get("/stats", async (req, res, next) => {
  try {
    const [userCount, announcementCount, locationCount, unverifiedLocationCount] = await Promise.all([
      User.countDocuments(),
      Announcement.countDocuments(),
      CampusLocation.countDocuments(),
      CampusLocation.countDocuments({ verified: false }),
    ]);
    res.json({ userCount, announcementCount, locationCount, unverifiedLocationCount });
  } catch (err) {
    next(err);
  }
});

// GET /api/admin/users — content_admin+ only (user management is sensitive)
router.get("/users", requireRole("content_admin", "super_admin"), async (req, res, next) => {
  try {
    const users = await User.find().select("-passwordHash -matricNumber").sort({ createdAt: -1 }).limit(200);
    res.json({ users });
  } catch (err) {
    next(err);
  }
});

// PATCH /api/admin/users/:id/role — super_admin only
router.patch("/users/:id/role", requireRole("super_admin"), async (req, res, next) => {
  try {
    const { role } = req.body;
    const validRoles = ["student", "moderator", "content_admin", "super_admin"];
    if (!validRoles.includes(role)) {
      return res.status(400).json({ error: "Invalid role." });
    }
    const user = await User.findByIdAndUpdate(req.params.id, { role }, { new: true }).select(
      "-passwordHash -matricNumber"
    );
    res.json({ user });
  } catch (err) {
    next(err);
  }
});

// PATCH /api/admin/users/:id/suspend — content_admin+
router.patch("/users/:id/suspend", requireRole("content_admin", "super_admin"), async (req, res, next) => {
  try {
    // In a fuller implementation this would flip an `isSuspended` flag checked at login.
    // Left as a clear extension point for the MVP scaffold.
    res.json({ message: "Suspend flow is a stub — wire up an isSuspended field on User to finish this." });
  } catch (err) {
    next(err);
  }
});

export default router;
