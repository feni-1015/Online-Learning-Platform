import mongoose from "mongoose";

const enrollmentSchema = new mongoose.Schema(
  {
    studentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    courseId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Course",
      required: true,
    },

    // FORM DATA
    message: String,
    experience: String,
    goal: String,
  },
  { timestamps: true }
);

export default mongoose.model("Enrollment", enrollmentSchema);