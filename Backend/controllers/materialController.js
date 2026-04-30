import Material from "../models/Material.js";

export const uploadMaterial = async (req, res) => {
  try {
    const { title, description, courseId } = req.body;

    console.log("FILE:", req.file);
    console.log("BODY:", req.body);
    console.log("USER:", req.user);

    if (!req.file) {
      return res.status(400).json({
        message: "PDF file required"
      });
    }

    if (!title || !courseId) {
      return res.status(400).json({
        message: "Missing title or courseId"
      });
    }

    const pdfUrl = `/uploads/${req.file.filename}`;

    const material = await Material.create({
      title,
      courseId,
      description: req.body.description || "",
      pdfUrl,
      uploadedBy: req.user.id
    });

    await material.save();

    res.status(201).json({
      message: "Material uploaded successfully",
      material
    });

  } catch (error) {
    console.error("UPLOAD ERROR:", error);

    res.status(500).json({
      message: error.message
    });
  }
};

// Get materials for a course
import mongoose from "mongoose";

// export const getMaterialsByCourse = async (req, res) => {
//   try {
//     const { courseId } = req.params;
//  if (!courseId) {
//     return res.status(400).json({
//       message: "Course ID is required"
//     });
//   }
//     console.log("Requested courseId:", courseId);

//     if (!mongoose.Types.ObjectId.isValid(courseId)) {
//       return res.status(400).json({
//         message: "Invalid courseId"
//       });
//     }

//     const materials = await Material.find({
//       course: courseId
//       // courseId: new mongoose.Types.ObjectId(courseId)
//     }).sort({ createdAt: -1 });

//     console.log("Found materials:", materials);

//     res.json(materials);

//   } catch (error) {
//     console.error("FETCH ERROR:", error);

//     res.status(500).json({
//       message: error.message
//     });
//   }
// };


// get all materials

export const getMaterialsByCourse = async (req, res) => {
  try {
    const { courseId } = req.params

    const materials = await Material.find({ 
      courseId , 
      isDeleted: false
    }).sort({ createdAt: -1 })

    return res.status(200).json({
      success: true,
      data: materials
    })

  } catch (err) {
    return res.status(500).json({
      success: false,
      message: err.message
    })
  }
}

//  all materials
export const getAllMaterials = async (req, res) => {
  try {
    const materials = await Material.find({
       isDeleted: false,
      }).sort({ createdAt: -1 });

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

// Delete material (soft delete)
export const deleteMaterial = async (req, res) => {
  try {
    const { id } = req.params;
       console.log("DELETE HIT:", id);

       const material = await Material.findByIdAndUpdate(
      id,
      { isDeleted: true },
      { new: true } // 🔥 IMPORTANT
    );

    if (!material) {
      return res.status(404).json({ message: "Material not found" });
    }

    // soft delete
    material.isDeleted = true;
    await material.save();
  console.log("AFTER DELETE:", material);
    res.json({ message: "Material deleted successfully" , material});
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};
