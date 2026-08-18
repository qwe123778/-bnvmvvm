import { Router } from "express";
import Course from "../models/Course.js";
import StudentCourse from "../models/StudentCourse.js";
import { requireAuth } from "../middleware/auth.js";
import { requireRole } from "../middleware/roleCheck.js";

const router = Router();

// GET /api/courses?level=100&semester=first&departmentId=...
router.get("/", async (req, res, next) => {
  try {
    const { level, semester, departmentId } = req.query;
    const filter = {};
    if (level) filter.level = level;
    if (semester) filter.semester = semester;
    if (departmentId) filter.departmentId = departmentId;

    const courses = await Course.find(filter).sort({ code: 1 });
    res.json({ courses });
  } catch (err) {
    next(err);
  }
});

// POST /api/courses — content_admin+ manage catalog
router.post("/", requireAuth, requireRole("content_admin", "super_admin"), async (req, res, next) => {
  try {
    const course = await Course.create(req.body);
    res.status(201).json({ course });
  } catch (err) {
    next(err);
  }
});

// ---- Personal course tracker (student's own list) ----

// GET /api/courses/my
router.get("/my", requireAuth, async (req, res, next) => {
  try {
    const { level, semester } = req.query;
    const filter = { userId: req.user._id };
    if (level) filter.level = level;
    if (semester) filter.semester = semester;

    const courses = await StudentCourse.find(filter).sort({ createdAt: -1 });
    res.json({ courses });
  } catch (err) {
    next(err);
  }
});

// POST /api/courses/my
router.post("/my", requireAuth, async (req, res, next) => {
  try {
    const { courseCode, courseTitle, creditUnit, level, semester, lecturerName, courseId } = req.body;
    if (!courseCode || !courseTitle || !creditUnit || !level || !semester) {
      return res.status(400).json({ error: "courseCode, courseTitle, creditUnit, level and semester are required." });
    }
    const entry = await StudentCourse.create({
      userId: req.user._id,
      courseId,
      courseCode,
      courseTitle,
      creditUnit,
      level,
      semester,
      lecturerName,
    });
    res.status(201).json({ course: entry });
  } catch (err) {
    next(err);
  }
});

// PATCH /api/courses/my/:id
router.patch("/my/:id", requireAuth, async (req, res, next) => {
  try {
    const entry = await StudentCourse.findOneAndUpdate(
      { _id: req.params.id, userId: req.user._id },
      req.body,
      { new: true }
    );
    if (!entry) return res.status(404).json({ error: "Course not found." });
    res.json({ course: entry });
  } catch (err) {
    next(err);
  }
});

// DELETE /api/courses/my/:id
router.delete("/my/:id", requireAuth, async (req, res, next) => {
  try {
    const deleted = await StudentCourse.findOneAndDelete({ _id: req.params.id, userId: req.user._id });
    if (!deleted) return res.status(404).json({ error: "Course not found." });
    res.json({ success: true });
  } catch (err) {
    next(err);
  }
});

export default router;
