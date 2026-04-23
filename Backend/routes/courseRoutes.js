import express from "express";
import uploadVideo from "../middleware/uploadVideo.js";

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

export default router;