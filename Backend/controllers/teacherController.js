import Enrollment from "../models/Enrollment.js";

export const getTeacherStudents = async (req, res) => {
  try {
    const {
      search = "",
      status,
      sort = "newest",
      page = 1,
      limit = 10
    } = req.query;

    const query = {};

    // 🔍 Search (name/email)
    if (search) {
      query.$or = [
        { "studentId.name": { $regex: search, $options: "i" } },
        { "studentId.email": { $regex: search, $options: "i" } }
      ];
    }

    // 🎯 Filter by status
    if (status) {
      query.status = status;
    }

    // 📊 Sorting
    let sortOption = {};
    if (sort === "newest") sortOption = { createdAt: -1 };
    if (sort === "oldest") sortOption = { createdAt: 1 };
    if (sort === "progress") sortOption = { progress: -1 };

    const students = await Enrollment.find()
      .populate("studentId")
      .populate("courseId")
      .sort(sortOption)
      .skip((page - 1) * limit)
      .limit(Number(limit));

    // apply search manually after populate
    let filtered = students.filter((e) => {
      return (
        e.studentId?.name?.toLowerCase().includes(search.toLowerCase()) ||
        e.studentId?.email?.toLowerCase().includes(search.toLowerCase())
      );
    });

    const total = filtered.length;

    res.json({
      data: filtered,
      total,
      page: Number(page),
      totalPages: Math.ceil(total / limit)
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server error" });
  }
};