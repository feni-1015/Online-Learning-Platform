import express from "express";

import {
  enrollStudent,
  getTeacherStudents,
} from "../controllers/enrollmentController.js";

import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.post(
  "/enroll",
  authMiddleware,
  enrollStudent
);



router.get(
  "/teacher/students",
  authMiddleware,
  getTeacherStudents
);

export default router;