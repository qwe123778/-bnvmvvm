import { Router } from "express";
import Service from "../models/Service.js";
import { requireAuth } from "../middleware/auth.js";
import { requireRole } from "../middleware/roleCheck.js";

const router = Router();

// GET /api/services?category=Library
router.get("/", async (req, res, next) => {
  try {
    const { category } = req.query;
    const filter = category ? { category } : {};
    const services = await Service.find(filter).populate("locationId").sort({ name: 1 });
    res.json({ services });
  } catch (err) {
    next(err);
  }
});

// POST /api/services — content_admin+
router.post("/", requireAuth, requireRole("content_admin", "super_admin"), async (req, res, next) => {
  try {
    const service = await Service.create({
      ...req.body,
      lastVerifiedAt: req.body.verified ? new Date() : undefined,
    });
    res.status(201).json({ service });
  } catch (err) {
    next(err);
  }
});

export default router;
