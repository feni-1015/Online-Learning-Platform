import mongoose from "mongoose";

const materialSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true
    },
    description: {
      type: String,
      required: true
    },
    courseId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Course",
      required: true
    },
    uploadedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User"
    },
    pdfUrl: {
      type: String,
      required: true
    },
    isDeleted: {
      type: Boolean,
      default: false,
    }

  },
  { timestamps: true }
);

export default mongoose.model("Material", materialSchema);