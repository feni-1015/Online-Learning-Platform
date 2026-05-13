import { useEffect, useState } from "react"
import CoursesCard from "../components/CoursesCard"
import type { Course } from "../../type/course"
import axios from "axios"

const MyCourses = () => {
  const [courses, setCourses] = useState<Course[]>([])
  const [editIndex, setEditIndex] = useState<number | null>(null)
  const [editData, setEditData] = useState<Course | null>(null)

  const handleDelete = async (id: string) => {
    try {
      const token = localStorage.getItem("token")

      await axios.delete(`http://localhost:5000/api/teacher/course/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      })

      setCourses((prev) => prev.filter((c) => c._id !== id))
    } catch (error) {
      console.log(error)
    }
  }

  const handleEdit = (course: Course) => {
    const index = courses.findIndex((c) => c._id === course._id)
    if (index !== -1) {
      setEditIndex(index)
      setEditData(course)
    }
  }

  const handleUpdate = () => {
    if (editIndex === null || !editData) return
    const updated = [...courses]
    updated[editIndex] = editData
    setCourses(updated)
    setEditIndex(null)
    setEditData(null)
  }

  useEffect(() => {
    const loadCourses = async () => {
      try {
        const token = localStorage.getItem("token")
        const res = await axios.get("http://localhost:5000/api/teacher/courses", {
          headers: { Authorization: `Bearer ${token}` }
        })
        setCourses(res.data)
      } catch (error) {
        console.log(error)
      }
    }

    loadCourses()
  }, [])

  return (
    <div className="space-y-5">
      <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">My Courses</h1>

      {editData && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">
            <h2 className="mb-4 text-xl font-bold">Edit Course</h2>

            <input className="mb-2 min-h-11 w-full rounded-lg border p-2.5" value={editData.title} onChange={(e) => setEditData({ ...editData, title: e.target.value })} />
            <input className="mb-2 min-h-11 w-full rounded-lg border p-2.5" value={editData.category} onChange={(e) => setEditData({ ...editData, category: e.target.value })} />
            <input className="mb-2 min-h-11 w-full rounded-lg border p-2.5" value={editData.duration} onChange={(e) => setEditData({ ...editData, duration: e.target.value })} />

            <div className="mt-3 flex gap-2">
              <button onClick={handleUpdate} className="min-h-11 w-full rounded bg-green-500 text-white">Update</button>
              <button onClick={() => { setEditData(null); setEditIndex(null) }} className="min-h-11 w-full rounded bg-gray-400 text-white">Cancel</button>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 2xl:grid-cols-3">
        {courses.map((course) => (
          <CoursesCard key={course._id} course={course} onDelete={() => handleDelete(course._id)} onEdit={() => handleEdit(course)} />
        ))}
      </div>
    </div>
  )
}

export default MyCourses
