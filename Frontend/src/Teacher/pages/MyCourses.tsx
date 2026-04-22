import { useState } from "react"
import CoursesCard from "../components/CoursesCard"

type Course = {
  category: string
  title: string
  teacher: string
  duration: string
  rating: number
  price: number
}

const MyCourses = () => {

  const [courses, setCourses] = useState<Course[]>(() => {
    const stored = localStorage.getItem("courses")
    return stored ? JSON.parse(stored) : []
  })

  const [editIndex, setEditIndex] = useState<number | null>(null)
  const [editData, setEditData] = useState<Course | null>(null)

  // DELETE
  const handleDelete = (index: number) => {
    const updated = courses.filter((_, i) => i !== index)

    setCourses(updated)
    localStorage.setItem("courses", JSON.stringify(updated))
  }

  // OPEN EDIT
  const handleEdit = (index: number) => {
    setEditIndex(index)
    setEditData(courses[index])
  }

  // UPDATE
  const handleUpdate = () => {
    if (editIndex === null || !editData) return

    const updated = [...courses]
    updated[editIndex] = editData

    setCourses(updated)
    localStorage.setItem("courses", JSON.stringify(updated))

    setEditIndex(null)
    setEditData(null)
  }

  return (
    <div className="p-5">

      <h1 className="text-2xl font-bold mb-5">
        My Courses
      </h1>

      {/* EDIT MODAL */}
      {editData && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center">

          <div className="bg-white p-6 rounded-xl w-96">

            <h2 className="text-xl font-bold mb-4">
              Edit Course
            </h2>

            <input
              className="border p-2 w-full mb-2"
              value={editData.title}
              onChange={(e) =>
                setEditData({ ...editData, title: e.target.value })
              }
            />

            <input
              className="border p-2 w-full mb-2"
              value={editData.teacher}
              onChange={(e) =>
                setEditData({ ...editData, teacher: e.target.value })
              }
            />

            <input
              className="border p-2 w-full mb-2"
              value={editData.duration}
              onChange={(e) =>
                setEditData({ ...editData, duration: e.target.value })
              }
            />

            <div className="flex gap-2 mt-3">

              <button
                onClick={handleUpdate}
                className="bg-green-500 text-white w-full py-2 rounded"
              >
                Update
              </button>

              <button
                onClick={() => {
                  setEditData(null)
                  setEditIndex(null)
                }}
                className="bg-gray-400 text-white w-full py-2 rounded"
              >
                Cancel
              </button>

            </div>

          </div>
        </div>
      )}

      {/* COURSE GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">

        {courses.map((course, index) => (
          <CoursesCard
            key={index}
            category={course.category}
            price={course.price}
            title={course.title}
            teacher={course.teacher}
            duration={course.duration}
            rating={course.rating}
            onDelete={() => handleDelete(index)}
            onEdit={() => handleEdit(index)}   // ✅ IMPORTANT FIX
          />
        ))}

      </div>

    </div>
  )
}

export default MyCourses