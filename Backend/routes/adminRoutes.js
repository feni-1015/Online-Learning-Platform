import express from "express"
import Course from "../models/Course.js"

const router = express.Router()

// Get all courses
router.get("/courses", async (req, res) => {
  const courses = await Course.find().populate("teacherId")
  res.json(courses)
})

// Approve course
router.put("/course/approve/:id", async (req, res) => {
  const course = await Course.findByIdAndUpdate(
    req.params.id,
    { status: "approved" },
    { new: true }
  )
  res.json(course)
})

// Reject course
router.put("/course/reject/:id", async (req, res) => {
  const course = await Course.findByIdAndUpdate(
    req.params.id,
    { status: "rejected" },
    { new: true }
  )
  res.json(course)
})

router.get("/reports", async (req, res) => {
  try {
    res.json({
      students: 120,
      courses: 15,
      revenue: 50000,
    });
  } catch (err) {
    res.status(500).json({
      message: "Server error",
    });
  }
});

export default router