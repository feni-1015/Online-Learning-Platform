import { useEffect, useState } from "react"

type Course = {
  _id: string
  title: string
  category: string
  duration: string
  rating: number
  price: number
  status: string
  video: string
  teacherId: {
    _id: string
    name: string
  }
}

const ManageCourses = () => {
  const [courses, setCourses] = useState<Course[]>([])
  const [search, setSearch] = useState("")

  useEffect(() => {
    fetch("http://localhost:5000/api/admin/courses")
      .then((res) => res.json())
      .then((data) => setCourses(data))
  }, [])

  const updateStatus = async (id: string, action: string) => {
    await fetch(`http://localhost:5000/api/admin/course/${action}/${id}`, { method: "PUT" })

    setCourses((prev) =>
      prev.map((c) =>
        c._id === id
          ? {
              ...c,
              status: action === "approve" ? "approved" : "rejected"
            }
          : c
      )
    )
  }

  const filteredCourses = courses.filter((course) =>
    course.title.toLowerCase().includes(search.toLowerCase())
  )

  const getStatusColor = (status: string) => {
    switch (status) {
      case "approved":
        return "bg-green-100 text-green-700"
      case "rejected":
        return "bg-red-100 text-red-700"
      default:
        return "bg-yellow-100 text-yellow-700"
    }
  }

  return (
    <section className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-bold text-gray-800 sm:text-3xl">Manage Courses</h1>
        <input
          type="text"
          placeholder="Search courses..."
          value={search}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearch(e.target.value)}
          className="min-h-11 w-full rounded-lg border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 sm:max-w-xs"
        />
      </div>

      <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white shadow-sm">
        <table className="min-w-245 w-full text-sm">
          <thead className="bg-gray-100 text-gray-600">
            <tr>
              <th className="py-3 px-4 text-left">Course</th>
              <th className="px-4 text-left">Category</th>
              <th className="px-4 text-left">Teacher</th>
              <th className="px-4 text-left">Duration</th>
              <th className="px-4 text-left">Price</th>
              <th className="px-4 text-left">Status</th>
              <th className="px-4 text-center">Video</th>
              <th className="px-4 text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredCourses.length === 0 ? (
              <tr>
                <td colSpan={8} className="py-6 text-center text-gray-500">No courses found</td>
              </tr>
            ) : (
              filteredCourses.map((course) => (
                <tr key={course._id} className="border-b transition hover:bg-gray-50">
                  <td className="py-4 px-4 font-medium">{course.title}</td>
                  <td className="px-4">{course.category}</td>
                  <td className="px-4">{course.teacherId?.name || "N/A"}</td>
                  <td className="px-4">{course.duration}</td>
                  <td className="px-4 font-medium">Rs {course.price}</td>
                  <td className="px-4">
                    <span className={`rounded-full px-2 py-1 text-xs font-semibold capitalize ${getStatusColor(course.status)}`}>
                      {course.status}
                    </span>
                  </td>
                  <td className="px-4 py-5 text-center">
                    {course.video ? (
                      <video controls className="mx-auto w-36 rounded">
                        <source src={`http://localhost:5000/${course.video}`} type="video/mp4" />
                      </video>
                    ) : (
                      <span className="text-gray-400">No video</span>
                    )}
                  </td>
                  <td className="px-4">
                    <div className="flex justify-center gap-2">
                      <button onClick={() => updateStatus(course._id, "approve")} className="rounded-lg bg-green-500 px-3 py-1 text-sm text-white transition hover:bg-green-600">Approve</button>
                      <button onClick={() => updateStatus(course._id, "reject")} className="rounded-lg bg-red-500 px-3 py-1 text-sm text-white transition hover:bg-red-600">Reject</button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  )
}

export default ManageCourses
