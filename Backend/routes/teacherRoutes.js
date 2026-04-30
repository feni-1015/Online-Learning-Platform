import express from "express";
import upload from "../middleware/uploadvideo.js";

import {
  createCourse,
  getTeacherCourses
} from "../controllers/courseController.js";

import Course from "../models/Course.js";
import User from "../models/User.js";
import authMiddleware from "../middleware/authMiddleware.js";
import Enrollment from "../models/Enrollment.js";
import {getTeacherStudents} from "../controllers/teacherController.js"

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
  authMiddleware,
  getTeacherCourses
);

/* DELETE COURSE */
router.delete(
  "/course/:id",
  authMiddleware,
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


router.get("/students", authMiddleware, async (req, res) => {
  try {
    const teacherId = req.user.id;

    const enrollments = await Enrollment.find()
      .populate("courseId")
      .populate("studentId");

    const filtered = enrollments.filter(
      (e) =>
        e.courseId &&
        String(e.courseId.teacherId) === String(teacherId)
    );

    const students = filtered.map((e) => ({
      _id: e.studentId._id,
      name: e.studentId.name,
      email: e.studentId.email,
      course: e.courseId.title,
    }));

    res.json(students);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;