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

  useEffect(() => {
    fetch("http://localhost:5000/api/admin/courses")
      .then(res => res.json())
      .then(data => {
        console.log("🔥 API RESPONSE:", data)
        setCourses(data)
        console.log("DATA:", data)
      })
  }, [])

  const updateStatus = async (id: string, action: string) => {
    const res = await fetch(
      `http://localhost:5000/api/admin/course/${action}/${id}`,
      { method: "PUT" }
    )

    const data = await res.json()
    console.log("STATUS UPDATED:", data)

    setCourses(prev =>
      prev.map(c =>
        c._id === id
          ? {
            ...c,
            status: action === "approve" ? "approved" : "rejected"
          }
          : c
      )
    )
  }

  return (
    <div id="courses" className="px-4 overflow-scroll h-[calc(100vh-78px)]">

      <h1 className="text-2xl font-bold mb-4">
        Manage Courses
      </h1>

      {courses.length === 0 ? (
        <p>No courses found</p>
      ) : (
        courses.map((course) => (
          <div
            key={course._id}
            className="border p-4 mt-4 rounded shadow"
          >
            <h2 className="text-lg font-bold">
              {course.title}
            </h2>
        {course.video && (
        <video
          width="250"
          controls
          className="mt-2"
        >
          <source
            src={`http://localhost:5000/${course.video}`}
            type="video/mp4"
          />
        </video>
      )}

            <p>Category: {course.category}</p>

            <p>
              Teacher: {course.teacherId?.name}
            </p>

            <p>Duration: {course.duration}</p>

            <p>Price: ₹{course.price}</p>

            <p>
              Status:{" "}
              <span className="font-bold">
                {course.status}
              </span>
            </p>

            {/* BUTTONS */}
            <div className="flex gap-2 mt-3">

              <button
                onClick={() => updateStatus(course._id, "approve")}
                className="bg-green-500 text-white px-3 py-1 rounded"
              >
                Approve
              </button>

              <button
                onClick={() => updateStatus(course._id, "reject")}
                className="bg-red-500 text-white px-3 py-1 rounded"
              >
                Reject
              </button>

            </div>

          </div>
        ))
      )}

    </div>
  )
}

export default ManageCourses