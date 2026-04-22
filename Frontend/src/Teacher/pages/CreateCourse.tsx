import { useState } from "react"
import { useNavigate } from "react-router-dom"

type Course = {
  category: string
  title: string
  teacher: string
  duration: string
  rating: number
  price: number
}

const CreateCourse = () => {

  const navigate = useNavigate()

  const [formData, setFormData] = useState<Course>({
    category: "",
    title: "",
    teacher: "",
    duration: "",
    rating: 0,
    price: 0
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // Save course to localStorage
    const existingCourses =
      JSON.parse(localStorage.getItem("courses") || "[]")

    existingCourses.push(formData)

    localStorage.setItem(
      "courses",
      JSON.stringify(existingCourses)
    )

    alert("Course Created Successfully")

    navigate("/teacher/courses")
  }

  return (
    <div className="p-6">

      <h1 className="text-2xl font-bold mb-6">
        Create New Course
      </h1>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-2 gap-4 bg-white p-6 rounded-xl shadow-md"
      >

        <input
          type="text"
          name="category"
          placeholder="Category"
          onChange={handleChange}
          required
          className="border p-2 rounded"
        />

        <input
          type="text"
          name="title"
          placeholder="Course Title"
          onChange={handleChange}
          required
          className="border p-2 rounded"
        />

        <input
          type="text"
          name="teacher"
          placeholder="Teacher Name"
          onChange={handleChange}
          required
          className="border p-2 rounded"
        />

        <input
          type="text"
          name="duration"
          placeholder="Duration (e.g. 12h)"
          onChange={handleChange}
          required
          className="border p-2 rounded"
        />

        <input
          type="number"
          name="rating"
          placeholder="Rating"
          onChange={handleChange}
          required
          className="border p-2 rounded"
        />

        <input
          type="number"
          name="price"
          placeholder="Price"
          onChange={handleChange}
      
          className="border p-2 rounded"
        />

        <button
          type="submit"
          className="col-span-2 bg-green-500 text-white py-2 rounded-lg hover:bg-green-600"
        >
          Create Course
        </button>

      </form>

    </div>
  )
}

export default CreateCourse