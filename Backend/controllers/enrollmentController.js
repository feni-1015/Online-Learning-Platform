import Enrollment from "../models/Enrollment.js";
import Course from "../models/Course.js";
import Razorpay from "razorpay";
import crypto from "crypto";

const getRazorpayInstance = () =>
  new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET,
  });

const buildEnrollmentData = (req, course) => ({
  studentId: req.user.id,
  courseId: course._id,
  teacherId: course.teacherId,
  paymentStatus: "paid",
  message: req.body?.formData?.message || "",
  name: req.body?.formData?.name || "",
  email: req.body?.formData?.email || "",
  goal: req.body?.formData?.goal || "",
});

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

export const createEnrollmentOrder = async (req, res) => {
  try {
    if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) {
      return res.status(500).json({
        message: "Razorpay keys are missing in backend environment",
      });
    }

    const { courseId } = req.body;
    const studentId = req.user.id;

    const course = await Course.findById(courseId);

    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }

    const existing = await Enrollment.findOne({ studentId, courseId });

    if (existing) {
      return res.status(400).json({ message: "Already enrolled" });
    }

    if (!course.price || course.price <= 0) {
      return res.status(400).json({ message: "Invalid course price" });
    }

    const razorpay = getRazorpayInstance();

    const order = await razorpay.orders.create({
      amount: Math.round(course.price * 100),
      currency: "INR",
      receipt: `course_${course._id}_${Date.now()}`,
      notes: {
        courseId: String(course._id),
        studentId: String(studentId),
      },
    });

    res.status(201).json({
      order,
      key: process.env.RAZORPAY_KEY_ID,
      course: {
        _id: course._id,
        title: course.title,
        price: course.price,
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const verifyEnrollmentPayment = async (req, res) => {
  try {
    const {
      courseId,
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
    } = req.body;
    const studentId = req.user.id;

    if (
      !courseId ||
      !razorpay_order_id ||
      !razorpay_payment_id ||
      !razorpay_signature
    ) {
      return res.status(400).json({ message: "Missing payment details" });
    }

    const course = await Course.findById(courseId);

    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }

    const existing = await Enrollment.findOne({ studentId, courseId });

    if (existing) {
      return res.status(400).json({ message: "Already enrolled" });
    }

    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest("hex");

    if (expectedSignature !== razorpay_signature) {
      return res.status(400).json({ message: "Payment verification failed" });
    }

    const enrollment = new Enrollment({
      ...buildEnrollmentData(req, course),
      razorpayOrderId: razorpay_order_id,
      razorpayPaymentId: razorpay_payment_id,
      razorpaySignature: razorpay_signature,
    });

    await enrollment.save();

    res.status(201).json({
      message: "Payment verified and enrollment successful",
      enrollment,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
