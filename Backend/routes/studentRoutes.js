import express from "express"
import Course from "../models/Course.js"
import Enrollment from "../models/Enrollment.js";
import {
  enrollStudent,
  getTeacherStudents
} from "../controllers/enrollmentController.js";
import { getDashboardStats } from "../controllers/studentDashboardController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router()

router.get("/courses", async (req, res) => {
  try {
    const courses = await Course.find({ status: "approved" })
    res.json(courses)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

router.post("/enroll", async (req, res) => {
  try {
    const { studentId, courseId, message, experience, goal } = req.body;

    const alreadyEnrolled = await Enrollment.findOne({
      studentId,
      courseId,
    });

    if (alreadyEnrolled) {
      return res.status(400).json({ message: "Already enrolled" });
    }

    const enroll = await Enrollment.create({
      studentId,
      courseId,
      message,
      goal,
      name,
      email,
    });

    res.json(enroll);
  } catch (err) {
    res.status(500).json(err.message);
  }
});

router.get("/is-enrolled/:studentId/:courseId", async (req, res) => {
  try {
    const { studentId, courseId } = req.params;

    const data = await Enrollment.findOne({
      studentId,
      courseId,
    });

    res.json({ enrolled: !!data });
  } catch (err) {
    res.status(500).json(err.message);
  }
});

router.get(
  "/dashboard/:studentId", 
  authMiddleware, 
  getDashboardStats
);

export default router