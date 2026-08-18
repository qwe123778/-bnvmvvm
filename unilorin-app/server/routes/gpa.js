import { Router } from "express";
import GpaRecord from "../models/GpaRecord.js";
import { requireAuth } from "../middleware/auth.js";
import { GRADE_SCALE, gradeToPoint } from "../config/gradeScale.js";

const router = Router();

// GET /api/gpa/grade-scale — lets the frontend render the configured scale
router.get("/grade-scale", (req, res) => {
  res.json({ gradeScale: GRADE_SCALE });
});

// POST /api/gpa/calculate — stateless calculation, does not save anything
// body: { courses: [{ code, title, creditUnit, grade }] }
router.post("/calculate", (req, res, next) => {
  try {
    const { courses = [] } = req.body;
    if (!Array.isArray(courses) || courses.length === 0) {
      return res.status(400).json({ error: "Add at least one course to calculate a GPA." });
    }

    let totalCreditUnits = 0;
    let totalGradePoints = 0;
    const breakdown = courses.map((c) => {
      const gradePoint = gradeToPoint(c.grade);
      totalCreditUnits += c.creditUnit;
      totalGradePoints += gradePoint * c.creditUnit;
      return { ...c, gradePoint };
    });

    const gpa = totalCreditUnits > 0 ? Number((totalGradePoints / totalCreditUnits).toFixed(2)) : 0;

    res.json({ totalCreditUnits, totalGradePoints, gpa, courses: breakdown });
  } catch (err) {
    err.statusCode = 400;
    next(err);
  }
});

// GET /api/gpa/semesters — all saved semesters + cumulative CGPA for the logged-in student
router.get("/semesters", requireAuth, async (req, res, next) => {
  try {
    const records = await GpaRecord.find({ userId: req.user._id }).sort({ level: 1, semester: 1 });
    const totalUnits = records.reduce((sum, r) => sum + r.totalCreditUnits, 0);
    const totalPoints = records.reduce((sum, r) => sum + r.totalGradePoints, 0);
    const cgpa = totalUnits > 0 ? Number((totalPoints / totalUnits).toFixed(2)) : null;

    res.json({ records, cgpa });
  } catch (err) {
    next(err);
  }
});

// POST /api/gpa/semesters — save (or overwrite) a semester's result for CGPA tracking
router.post("/semesters", requireAuth, async (req, res, next) => {
  try {
    const { level, semester, courses = [] } = req.body;
    if (!level || !semester || courses.length === 0) {
      return res.status(400).json({ error: "level, semester and at least one course are required." });
    }

    let totalCreditUnits = 0;
    let totalGradePoints = 0;
    const breakdown = courses.map((c) => {
      const gradePoint = gradeToPoint(c.grade);
      totalCreditUnits += c.creditUnit;
      totalGradePoints += gradePoint * c.creditUnit;
      return { code: c.code, title: c.title, creditUnit: c.creditUnit, grade: c.grade, gradePoint };
    });
    const gpa = Number((totalGradePoints / totalCreditUnits).toFixed(2));

    const record = await GpaRecord.findOneAndUpdate(
      { userId: req.user._id, level, semester },
      { totalCreditUnits, totalGradePoints, gpa, courses: breakdown },
      { new: true, upsert: true }
    );

    res.status(201).json({ record });
  } catch (err) {
    next(err);
  }
});

// DELETE /api/gpa/semesters/:id
router.delete("/semesters/:id", requireAuth, async (req, res, next) => {
  try {
    const deleted = await GpaRecord.findOneAndDelete({ _id: req.params.id, userId: req.user._id });
    if (!deleted) return res.status(404).json({ error: "Semester record not found." });
    res.json({ success: true });
  } catch (err) {
    next(err);
  }
});

export default router;
