import { Router } from "express";
import Faculty from "../models/Faculty.js";
import Department from "../models/Department.js";
import { requireAuth } from "../middleware/auth.js";
import { requireRole } from "../middleware/roleCheck.js";

const router = Router();

// GET /api/faculties
router.get("/", async (req, res, next) => {
  try {
    const faculties = await Faculty.find().sort({ name: 1 });
    res.json({ faculties });
  } catch (err) {
    next(err);
  }
});

// GET /api/faculties/:id/departments
router.get("/:id/departments", async (req, res, next) => {
  try {
    const departments = await Department.find({ facultyId: req.params.id }).sort({ name: 1 });
    res.json({ departments });
  } catch (err) {
    next(err);
  }
});

// POST /api/faculties — content_admin+
router.post("/", requireAuth, requireRole("content_admin", "super_admin"), async (req, res, next) => {
  try {
    const faculty = await Faculty.create(req.body);
    res.status(201).json({ faculty });
  } catch (err) {
    next(err);
  }
});

export default router;
