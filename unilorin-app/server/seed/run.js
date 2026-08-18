import "dotenv/config";
import { connectDB } from "../config/db.js";
import mongoose from "mongoose";

import Faculty from "../models/Faculty.js";
import Department from "../models/Department.js";
import CampusLocation from "../models/CampusLocation.js";
import Announcement from "../models/Announcement.js";
import Service from "../models/Service.js";
import Course from "../models/Course.js";

import {
  faculties,
  departmentsByFaculty,
  campusLocations,
  announcements,
  services,
  sampleCourses,
} from "./seedData.js";

async function run() {
  await connectDB();

  console.log("[seed] clearing existing demo collections...");
  await Promise.all([
    Faculty.deleteMany({}),
    Department.deleteMany({}),
    CampusLocation.deleteMany({}),
    Announcement.deleteMany({}),
    Service.deleteMany({}),
    Course.deleteMany({}),
  ]);

  console.log("[seed] inserting faculties + departments...");
  const createdFaculties = await Faculty.insertMany(faculties);
  const departmentDocs = [];
  for (const faculty of createdFaculties) {
    const deptNames = departmentsByFaculty[faculty.name] || [];
    for (const name of deptNames) {
      departmentDocs.push({ facultyId: faculty._id, name });
    }
  }
  await Department.insertMany(departmentDocs);

  console.log("[seed] inserting campus locations...");
  await CampusLocation.insertMany(campusLocations);

  console.log("[seed] inserting announcements...");
  await Announcement.insertMany(announcements);

  console.log("[seed] inserting services...");
  await Service.insertMany(services);

  console.log("[seed] inserting sample courses...");
  await Course.insertMany(sampleCourses);

  console.log("[seed] done.");
  await mongoose.disconnect();
  process.exit(0);
}

run().catch((err) => {
  console.error("[seed] failed:", err);
  process.exit(1);
});
