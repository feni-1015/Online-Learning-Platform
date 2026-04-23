import { useState } from "react"
import { useNavigate } from "react-router-dom"
import axios from "axios"

type Course = {
  category: string
  description: string
  title: string
  teacher: string
  duration: string
  rating: number
  price: number
  level: string
  video: string
}

const CreateCourse = () => {

  const navigate = useNavigate()
  const [video, setVideo] = useState<File | null>(null);

  const [formData, setFormData] = useState<Course>({
    video: "",
    level: "",
    description: "",
    category: "",
    title: "",
    teacher: "",
    duration: "",
    rating: 0,
    price: 0
  })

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

    const user = JSON.parse(
      localStorage.getItem("user") || "{}"
    );

    try {
      // Create FormData
      const data = new FormData();

      data.append("category", formData.category);
      data.append("title", formData.title);
      data.append("teacher", formData.teacher);
      data.append("duration", formData.duration);
      data.append("rating", String(formData.rating));
      data.append("price", String(formData.price));
      data.append("level", formData.level);
      data.append("description", formData.description);
      data.append("teacherId", user._id);

      if (video) {
        data.append("video", video);
      }

      const res = await axios.post(
        "http://localhost:5000/api/teacher/course",
        data,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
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
    <div id="courseForm" className="p-6 bg-blue-100 h-[calc(100vh-80px)] overflow-scroll">

      <h1 className="text-2xl font-bold mb-6 text-center">
        Create New Course
      </h1>
      <div className="flex justify-center items-center">
        <form
          onSubmit={handleSubmit}
          className="flex flex-col w-1/2 m-4 bg-blue-200 rounded p-5"
        >

          <input
            type="file"
            accept="video/*"
            className="border p-2 rounded mb-5"
            onChange={(e) =>
              setVideo(e.target.files?.[0] || null)
            }
          />

          <input
            type="text"
            name="category"
            placeholder="Category"
            onChange={handleChange}
            required
            className="border p-2 rounded mb-5"
          />

          <input
            type="text"
            name="title"
            placeholder="Course Title"
            onChange={handleChange}
            required
            className="border p-2 rounded mb-5"
          />
          <input
            type="text"
            name="level"
            placeholder="Level (Beginner / Intermediate)"
            onChange={handleChange}
            className="border p-2 rounded mb-5"
          />

          <textarea
            name="description"
            placeholder="Course Description"
            onChange={(e) =>
              setFormData({
                ...formData,
                description: e.target.value,
              })
            }
            className="border p-2 rounded mb-5"
          />

          <input
            type="text"
            name="teacher"
            placeholder="Teacher Name"
            onChange={handleChange}
            required
            className="border p-2 rounded mb-5"
          />

          <input
            type="text"
            name="duration"
            placeholder="Duration (e.g. 12h)"
            onChange={handleChange}
            required
            className="border p-2 rounded mb-5"
          />

          <input
            type="number"
            name="rating"
            placeholder="Rating"
            onChange={handleChange}
            required
            className="border p-2 rounded mb-5"
          />

          <input
            type="number"
            name="price"
            placeholder="Price"
            onChange={handleChange}

            className="border p-2 rounded mb-5"
          />

          <button
            type="submit"
            className="col-span-2 bg-green-500 text-white py-2 rounded-lg hover:bg-green-600"
          >
            Create Course
          </button>

        </form>
      </div>
    </div>
  )
}

export default CreateCourse