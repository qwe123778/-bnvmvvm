import { Router } from "express";
import User from "../models/User.js";
import StudentCourse from "../models/StudentCourse.js";
import GpaRecord from "../models/GpaRecord.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

// GET /api/users/me/dashboard — everything the academic dashboard needs in one call
router.get("/me/dashboard", requireAuth, async (req, res, next) => {
  try {
    const user = req.user;
    const courses = await StudentCourse.find({ userId: user._id }).sort({ createdAt: -1 });
    const gpaRecords = await GpaRecord.find({ userId: user._id }).sort({ level: 1, semester: 1 });

    const totalUnits = gpaRecords.reduce((sum, r) => sum + r.totalCreditUnits, 0);
    const totalPoints = gpaRecords.reduce((sum, r) => sum + r.totalGradePoints, 0);
    const cgpa = totalUnits > 0 ? Number((totalPoints / totalUnits).toFixed(2)) : null;

    res.json({
      profile: {
        name: user.name,
        level: user.level,
        faculty: user.faculty,
        department: user.department,
        onboarding: user.onboarding,
      },
      courses,
      gpaRecords,
      cgpa,
    });
  } catch (err) {
    next(err);
  }
});

// PATCH /api/users/me — update own profile
router.patch("/me", requireAuth, async (req, res, next) => {
  try {
    const allowed = ["name", "faculty", "department", "level", "gender", "profileImage", "privacy"];
    const updates = {};
    for (const key of allowed) {
      if (req.body[key] !== undefined) updates[key] = req.body[key];
    }
    const user = await User.findByIdAndUpdate(req.user._id, updates, { new: true });
    const { passwordHash, matricNumber, ...safe } = user.toObject();
    res.json({ user: safe });
  } catch (err) {
    next(err);
  }
});

// PATCH /api/users/me/onboarding — mark "I'm New Here" steps complete
router.patch("/me/onboarding", requireAuth, async (req, res, next) => {
  try {
    const { stepKey, completed } = req.body;
    if (!stepKey) return res.status(400).json({ error: "stepKey is required." });

    const user = req.user;
    const set = new Set(user.onboarding.completedSteps);
    if (completed) set.add(stepKey);
    else set.delete(stepKey);

    user.onboarding.completedSteps = Array.from(set);
    await user.save();

    res.json({ onboarding: user.onboarding });
  } catch (err) {
    next(err);
  }
});

export default router;
