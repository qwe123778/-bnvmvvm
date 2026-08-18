import { Router } from "express";
import TimetableEntry from "../models/Timetable.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

// GET /api/timetable — the student's own timetable, grouped by day on the client
router.get("/", requireAuth, async (req, res, next) => {
  try {
    const entries = await TimetableEntry.find({ userId: req.user._id }).sort({ day: 1, startTime: 1 });
    res.json({ entries });
  } catch (err) {
    next(err);
  }
});

// POST /api/timetable
router.post("/", requireAuth, async (req, res, next) => {
  try {
    const { courseCode, courseTitle, venue, day, startTime, endTime, lecturer } = req.body;
    if (!courseCode || !day || !startTime || !endTime) {
      return res.status(400).json({ error: "courseCode, day, startTime and endTime are required." });
    }
    const entry = await TimetableEntry.create({
      userId: req.user._id,
      courseCode,
      courseTitle,
      venue,
      day,
      startTime,
      endTime,
      lecturer,
    });
    res.status(201).json({ entry });
  } catch (err) {
    next(err);
  }
});

// PATCH /api/timetable/:id
router.patch("/:id", requireAuth, async (req, res, next) => {
  try {
    const entry = await TimetableEntry.findOneAndUpdate(
      { _id: req.params.id, userId: req.user._id },
      req.body,
      { new: true }
    );
    if (!entry) return res.status(404).json({ error: "Timetable entry not found." });
    res.json({ entry });
  } catch (err) {
    next(err);
  }
});

// DELETE /api/timetable/:id
router.delete("/:id", requireAuth, async (req, res, next) => {
  try {
    const deleted = await TimetableEntry.findOneAndDelete({ _id: req.params.id, userId: req.user._id });
    if (!deleted) return res.status(404).json({ error: "Timetable entry not found." });
    res.json({ success: true });
  } catch (err) {
    next(err);
  }
});

export default router;
