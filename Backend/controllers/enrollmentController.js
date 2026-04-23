import Enrollment from "../models/Enrollment.js";

// ENROLL STUDENT
export const enrollCourse = async (req, res) => {
  try {
    const { studentId, courseId } = req.body;

    const alreadyEnrolled = await Enrollment.findOne({
      studentId,
      courseId,
    });

    if (alreadyEnrolled) {
      return res.status(400).json({ message: "Already enrolled" });
    }

    const enrollment = new Enrollment({
      studentId,
      courseId,
    });

    await enrollment.save();

    res.json({ message: "Enrolled successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// GET ENROLLED COURSES FOR STUDENT
export const getStudentEnrollments = async (req, res) => {
  try {
    const { studentId } = req.params;

    const data = await Enrollment.find({ studentId }).populate("courseId");

    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// CHECK ENROLLMENT
export const isEnrolled = async (req, res) => {
  try {
    const { studentId, courseId } = req.params;

    const found = await Enrollment.findOne({ studentId, courseId });

    res.json({ enrolled: !!found });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};