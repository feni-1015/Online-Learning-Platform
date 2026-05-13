import { useEffect, useState } from "react"
import axios from "axios"

type Course = {
  _id: string
  title: string
  category: string
  duration: string
  video?: string
  status?: string
  teacherId?: {
    name: string
  }
}

const StudentCourses = () => {
  const [courses, setCourses] = useState<Course[]>([])
  const [loading, setLoading] = useState(true)
  const [enrolledCourses, setEnrolledCourses] = useState<string[]>([])

  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null)
  const [form, setForm] = useState(false)

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    goal: "",
    message: ""
  })

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        const user = JSON.parse(localStorage.getItem("user") || "{}")
        const token = localStorage.getItem("token")

        const res = await axios.get("http://localhost:5000/api/teacher/courses", {
          headers: { Authorization: `Bearer ${token}` }
        })

        const approved = res.data.filter((course: Course) => course.status === "approved")
        const enrolledList: string[] = []

        for (const course of approved) {
          const check = await axios.get(
            `http://localhost:5000/api/student/is-enrolled/${user._id}/${course._id}`
          )
          if (check.data.enrolled) enrolledList.push(course._id)
        }

        setCourses(approved)
        setEnrolledCourses(enrolledList)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  const handleEnrollClick = (course: Course) => {
    setSelectedCourse(course)
    setForm(true)
  }

  const closeForm = () => {
    setForm(false)
    setSelectedCourse(null)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const enrollCourse = async (courseId: string) => {
    const token = localStorage.getItem("token")

    await axios.post(
      "http://localhost:5000/api/enrollment/enroll",
      { courseId },
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    )

    alert("Enrollment successful")
    closeForm()
  }

  return (
    <div className="space-y-5 md:space-y-6">
      <header>
        <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">Explore Courses</h1>
        <p className="text-sm text-gray-500">Learn new skills and grow your career</p>
      </header>

      {loading ? (
        <p className="text-sm text-gray-500">Loading courses...</p>
      ) : courses.length === 0 ? (
        <p className="text-sm text-gray-500">No courses available yet.</p>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 2xl:grid-cols-3">
          {courses.map((course) => {
            const isEnrolled = enrolledCourses.includes(course._id)

            return (
              <article
                key={course._id}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative flex h-44 items-center justify-center bg-gray-100 sm:h-48">
                  {isEnrolled ? (
                    <video controls className="h-full w-full object-cover">
                      <source src={`http://localhost:5000/${course.video}`} type="video/mp4" />
                    </video>
                  ) : (
                    <span className="px-4 text-center text-sm text-gray-500">Enroll to access content</span>
                  )}

                  <span
                    className={`absolute right-3 top-3 rounded-full px-3 py-1 text-xs font-medium ${
                      isEnrolled ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {isEnrolled ? "Enrolled" : "Locked"}
                  </span>
                </div>

                <div className="flex grow flex-col p-4">
                  <h2 className="line-clamp-2 text-lg font-semibold text-gray-900">{course.title}</h2>
                  <p className="mt-1 text-sm text-gray-500">{course.category}</p>
                  <p className="mt-1 text-xs text-gray-500">Teacher: {course.teacherId?.name || "N/A"}</p>
                  <p className="mt-1 text-xs text-gray-400">Duration: {course.duration}</p>

                  {isEnrolled ? (
                    <button className="mt-4 min-h-11 w-full rounded-xl bg-emerald-500 px-4 py-2 text-sm font-medium text-white">
                      Continue Learning
                    </button>
                  ) : (
                    <button
                      onClick={() => handleEnrollClick(course)}
                      className="mt-4 min-h-11 w-full rounded-xl bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-700"
                    >
                      Enroll Now
                    </button>
                  )}
                </div>
              </article>
            )
          })}
        </div>
      )}

      {form && selectedCourse && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-lg space-y-3 rounded-2xl bg-white p-5 shadow-xl sm:p-6">
            <h2 className="text-xl font-semibold text-gray-900">Enroll in {selectedCourse.title}</h2>

            <input name="name" placeholder="Name" onChange={handleChange} className="min-h-11 w-full rounded-lg border border-gray-300 px-3" />
            <input name="email" placeholder="Email" onChange={handleChange} className="min-h-11 w-full rounded-lg border border-gray-300 px-3" />
            <input name="goal" placeholder="Goal" onChange={handleChange} className="min-h-11 w-full rounded-lg border border-gray-300 px-3" />
            <textarea name="message" placeholder="Message" onChange={handleChange} className="w-full rounded-lg border border-gray-300 p-3" />

            <button
              onClick={() => enrollCourse(selectedCourse._id)}
              className="min-h-11 w-full rounded-xl bg-indigo-600 px-4 py-2 text-white transition hover:bg-indigo-700"
            >
              Submit Enrollment
            </button>

            <button onClick={closeForm} className="min-h-11 w-full rounded-xl bg-gray-200 px-4 py-2 text-gray-800">
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default StudentCourses
