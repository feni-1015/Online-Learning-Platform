import express from "express";
import upload from "../middleware/uploadvideo.js";

import {
  createCourse,
  getTeacherCourses
} from "../controllers/CourseController.js";

import Course from "../models/Course.js";

const router = express.Router();

/* CREATE COURSE */
router.post(
  "/course",
  upload.single("video"),
  createCourse
);

/* GET ALL COURSES */
router.get(
  "/courses",
  getTeacherCourses
);

/* DELETE COURSE */
router.delete(
  "/course/:id",
  async (req, res) => {
    try {
      await Course.findByIdAndDelete(
        req.params.id
      );

      res.json({
        message: "deleted",
      });

    } catch (error) {
      res.status(500).json({
        message: error.message,
      });
    }
  }
);

export default router;