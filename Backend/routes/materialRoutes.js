import express from "express";
import uploadPdf from "../middleware/uploadPdf.js";
import {
  uploadMaterial,
  getAllMaterials,
  getMaterialsByCourse,
  deleteMaterial
} from "../controllers/materialController.js";
import authMiddleware from "../middleware/authMiddleware.js";
import Material from "../models/Material.js";

const router = express.Router();

// Teacher upload
router.post(
  "/upload",
  authMiddleware,
  uploadPdf.single("pdf"),
  uploadMaterial
);

// Get materials by course
router.get("/course/:courseId", getMaterialsByCourse);

// Get all materials (optional but useful)
router.get("/", async (req, res) => {
  try {
    const materials = await Material.find();
    res.json(materials);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

//  DELETE material
router.delete("/:id", deleteMaterial);

export default router;