import express from "express";
import uploadPdf from "../middleware/uploadPdf.js";
import {
  uploadMaterial,
  getAllMaterials,
  getMaterialsByCourse,
  deleteMaterial
} from "../controllers/materialController.js";
import authMiddleware from "../middleware/authMiddleware.js";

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
router.get("/", getAllMaterials);

//  DELETE material
router.delete("/:id", authMiddleware, deleteMaterial);
router.delete("/course/:id", authMiddleware, deleteMaterial);

export default router;
