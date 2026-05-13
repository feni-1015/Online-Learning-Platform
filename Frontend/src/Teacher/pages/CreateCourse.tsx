import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

type Course = {
  category: string;
  description: string;
  title: string;
  teacher: string;
  duration: string;
  // rating: number;
  price: number;
  level: string;
  video: string;
};

const CreateCourse = () => {
  const navigate = useNavigate();
  const [video, setVideo] = useState<File | null>(null);

  const [formData, setFormData] = useState<Course>({
    video: "",
    level: "",
    description: "",
    category: "",
    title: "",
    teacher: "",
    duration: "",
    // rating: 0,
    price: 0,
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]:
        name === "price" || name === "rating"
          ? Number(value)
          : value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const user = JSON.parse(localStorage.getItem("user") || "{}");

    try {
      const data = new FormData();

      Object.entries({
        category: formData.category,
        title: formData.title,
        teacher: formData.teacher,
        duration: formData.duration,
        // rating: String(formData.rating),
        price: String(formData.price),
        level: formData.level,
        description: formData.description,
        teacherId: user._id,
      }).forEach(([k, v]) => data.append(k, v));

      if (video) data.append("video", video);

      const res = await axios.post(
        "http://localhost:5000/api/teacher/course",
        data,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      if (res.status === 201 || res.status === 200) {
        alert("Course sent for approval");
        navigate("/teacher/courses");
      }
    } catch (error) {
      console.error(error);
      alert("Error creating course");
    }
  };

  return (
    <div className="flex items-center justify-center">
      <div className="w-full max-w-4xl overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-xl">
        {/* HEADER */}
        <div className="bg-linear-to-r from-blue-600 to-indigo-600 p-5 text-white md:p-6">
          <h1 className="text-2xl md:text-3xl font-bold">
            Create New Course
          </h1>
          <p className="text-sm opacity-80 mt-1">
            Fill details and publish for approval
          </p>
        </div>

        {/* FORM */}
        <form onSubmit={handleSubmit} className="p-4 sm:p-6 md:p-8">
          {/* VIDEO */}
          <div className="mb-6">
            <label className="text-sm font-semibold text-gray-700">
              Upload Video
            </label>
            <input
              type="file"
              accept="video/*"
              onChange={(e) => setVideo(e.target.files?.[0] || null)}
              className="mt-2 min-h-11 w-full rounded-xl border bg-gray-50 p-3"
            />
          </div>

          {/* GRID */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <input
              name="title"
              placeholder="Course Title"
              onChange={handleChange}
              className="min-h-11 rounded-xl border p-3 outline-none focus:ring-2 focus:ring-blue-400"
              required
            />

            <input
              name="category"
              placeholder="Category"
              onChange={handleChange}
              className="min-h-11 rounded-xl border p-3 outline-none focus:ring-2 focus:ring-blue-400"
              required
            />

            <input
              name="teacher"
              placeholder="Teacher Name"
              onChange={handleChange}
              className="min-h-11 rounded-xl border p-3 outline-none focus:ring-2 focus:ring-blue-400"
              required
            />

            <input
              name="level"
              placeholder="Level (Beginner / Advanced)"
              onChange={handleChange}
              className="min-h-11 rounded-xl border p-3 outline-none focus:ring-2 focus:ring-blue-400"
            />

            <input
              name="duration"
              placeholder="Duration (e.g. 10h)"
              onChange={handleChange}
              className="min-h-11 rounded-xl border p-3 outline-none focus:ring-2 focus:ring-blue-400"
              required
            />
{/* 
            <input
              name="rating"
              type="number"
              placeholder="Rating"
              onChange={handleChange}
              className="min-h-11 rounded-xl border p-3 outline-none focus:ring-2 focus:ring-blue-400"
              required
            /> */}

            <input
              name="price"
              type="number"
              placeholder="Price"
              onChange={handleChange}
              className="border rounded-xl p-3 focus:ring-2 focus:ring-blue-400 outline-none"
            />
          </div>

          {/* DESCRIPTION */}
          <div className="mt-5">
            <textarea
              name="description"
              placeholder="Course Description"
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              className="h-32 w-full rounded-xl border p-3 outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          {/* BUTTON */}
          <div className="mt-8 flex justify-center">
            <button
              type="submit"
              className="min-h-11 rounded-xl bg-linear-to-r from-green-500 to-emerald-600 px-6 py-3 font-semibold text-white transition-transform hover:scale-105"
            >
              Publish Course
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateCourse;
