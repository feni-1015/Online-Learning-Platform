import Enrollment from "../models/Enrollment.js"

export const getDashboardStats = async (req, res) => {

  try {

    const studentId = req.params.studentId

    const enrollments = await Enrollment.find({ studentId })
      .populate("courseId")

    const enrolledCourses = enrollments.length

    const completedCourses = enrollments.filter(
      e => e.completed
    ).length

    // safer calculation
    const hoursStudied = enrollments.reduce((sum, e) => {

      const duration = parseInt(e.courseId?.duration || "0")

      return sum + duration

    }, 0)

    res.json({
      enrolledCourses,
      completedCourses,
      hoursStudied
    })

  } catch (error) {
    res.status(500).json({
      message: error.message
    })
  }
}