import Course from "../models/Course.js";

export const createCourse = async (req, res) => {
  try {
    console.log("BODY:", req.body);
    console.log("FILE:", req.file);

    if (!req.file) {
      return res.status(400).json({
        message: "No video uploaded",
      });
    }

    const video =
      req.file.path.replace(/\\/g, "/");

    const newCourse = new Course({
      title: req.body.title,
      category: req.body.category,
      description: req.body.description,
      duration: req.body.duration,
      price: req.body.price,
      rating: req.body.rating,
      level: req.body.level,
      teacherId: req.body.teacherId,

      video: video,

      status: "pending",
    });

    await newCourse.save();

    res.status(201).json(newCourse);

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: error.message,
    });
  }
};

export const getTeacherCourses = async (
  req,
  res
) => {
  try {
    const courses =
      await Course.find()
        .populate(
          "teacherId",
          "name email"
        );

    res.json(courses);

  } catch (error) {
    res.status(500).json({
      message:
        "Error fetching courses",
    });
  }
};