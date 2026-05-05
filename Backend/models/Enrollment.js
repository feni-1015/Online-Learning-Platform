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
    teacherId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    progress: {
      type: Number,
      default: 0
    },

    completed: {
      type: Boolean,
      default: false
    },

    paymentStatus: {
      type: String,
      default: "pending",
    },
    razorpayOrderId: {
      type: String,
    },
    razorpayPaymentId: {
      type: String,
    },
    razorpaySignature: {
      type: String,
    },
    status: {
      type: String,
      default: "active"
    },

    // FORM DATA
    message: String,
    name: String,
    email: String,
    goal: String,
  },
  { timestamps: true }
);

export default mongoose.model("Enrollment", enrollmentSchema);
