import express from "express";

import {
  enrollStudent,
  getTeacherStudents,
  createEnrollmentOrder,
  verifyEnrollmentPayment,
} from "../controllers/enrollmentController.js";

import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.post(
  "/enroll",
  authMiddleware,
  enrollStudent
);

router.post(
  "/create-order",
  authMiddleware,
  createEnrollmentOrder
);

router.post(
  "/verify-payment",
  authMiddleware,
  verifyEnrollmentPayment
);



router.get(
  "/teacher/students",
  authMiddleware,
  getTeacherStudents
);

export default router;
