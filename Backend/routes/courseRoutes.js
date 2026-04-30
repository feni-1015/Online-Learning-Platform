import express from "express";
import uploadVideo from "../middleware/uploadVideo.js";
import Course from "../models/Course.js";

import {
  createCourse,
  getTeacherCourses,
} from "../controllers/courseController.js";

const router = express.Router();

router.post(
  "/course",
  uploadVideo.single("video"),
  createCourse
);

router.get(
  "/courses/:id",
  getTeacherCourses
);

router.get("/", async (req, res) => {
  try {
    const courses = await Course.find()
    res.json(courses)
  } catch (err) {
    res.status(500).json({
      message: err.message
    })
  }
})

export default router;