import Enrollment from "../models/Enrollment.js";
import Course from "../models/Course.js";

export const enrollStudent = async (req, res) => {
  try {
    const { courseId } = req.body;

    const studentId = req.user.id;

    const course = await Course.findById(courseId);

    if (!course) {
      return res.status(404).json({
        message: "Course not found",
      });
    }

    const existing = await Enrollment.findOne({
      studentId,
      courseId,
    });

    if (existing) {
      return res.status(400).json({
        message: "Already enrolled",
      });
    }

    const enrollment = new Enrollment({
      studentId,
      courseId,
      teacherId: course.teacherId,
      paymentStatus: "paid",
    });

    await enrollment.save();

    res.status(201).json({
      message: "Enrollment successful",
      enrollment,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const getTeacherStudents = async (req, res) => {
  try {
    const teacherId = req.user.id;

    const enrollments = await Enrollment.find({
      teacherId,
    })
      .populate("studentId", "name email")
      .populate("courseId", "title");

    res.status(200).json(enrollments);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};