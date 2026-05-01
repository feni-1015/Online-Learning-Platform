import Material from "../models/Material.js";
import mongoose from "mongoose";
import fs from "fs/promises";
import path from "path";

export const uploadMaterial = async (req, res) => {
  try {
    const { title, description, courseId } = req.body;

    console.log("FILE:", req.file);
    console.log("BODY:", req.body);
    console.log("USER:", req.user);

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "PDF file required"
      });
    }

    if (!title || !courseId) {
      return res.status(400).json({
        success: false,
        message: "Missing title or courseId"
      });
    }

    const pdfUrl = `/uploads/${req.file.filename}`;

    const material = await Material.create({
      title,
      courseId,
      description: description || "",
      pdfUrl,
      uploadedBy: req.user.id
    });

    return res.status(201).json({
      success: true,
      message: "Material uploaded successfully",
      data: material
    });
  } catch (error) {
    console.error("UPLOAD ERROR:", error);

    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

export const getMaterialsByCourse = async (req, res) => {
  try {
    const { courseId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(courseId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid courseId"
      });
    }

    const materials = await Material.find({
      courseId,
      isDeleted: false
    })
      .populate("courseId", "title")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      data: materials
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: err.message
    });
  }
};

export const getAllMaterials = async (req, res) => {
  try {
    const { courseId } = req.query;
    const query = { isDeleted: false };

    if (courseId) {
      if (!mongoose.Types.ObjectId.isValid(courseId)) {
        return res.status(400).json({
          success: false,
          message: "Invalid courseId"
        });
      }
      query.courseId = courseId;
    }

    const materials = await Material.find(query)
      .populate("courseId", "title")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      data: materials
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch materials",
      error: error.message
    });
  }
};

export const deleteMaterial = async (req, res) => {
  try {
    const { id } = req.params;
    console.log("DELETE HIT:", id);

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid material id"
      });
    }

    const material = await Material.findById(id);

    if (!material) {
      return res.status(404).json({
        success: false,
        message: "Material not found"
      });
    }

    if (material.pdfUrl) {
      const fileName = material.pdfUrl.split("/uploads/").pop();
      if (fileName) {
        const filePath = path.resolve("uploads", fileName);
        try {
          await fs.unlink(filePath);
          console.log("Deleted file:", filePath);
        } catch (fileErr) {
          if (fileErr.code !== "ENOENT") {
            console.error("FILE DELETE ERROR:", fileErr);
          } else {
            console.warn("File already missing:", filePath);
          }
        }
      }
    }

    await Material.deleteOne({ _id: id });

    return res.status(200).json({
      success: true,
      message: "Material deleted successfully",
      data: {
        _id: material._id
      }
    });
  } catch (error) {
    console.error("DELETE ERROR:", error);
    return res.status(500).json({
      success: false,
      message: "Server error while deleting material"
    });
  }
};
