import { useEffect, useState } from "react"
import axios from "axios"

const API_BASE_URL = import.meta.env.VITE_API_URL || ""
const DIRECT_API_BASE_URL = "http://127.0.0.1:5000"

declare global {
  interface Window {
    Razorpay: new (options: RazorpayOptions) => {
      open: () => void
    }
  }
}

type RazorpayOptions = {
  key: string
  amount: number
  currency: string
  name: string
  description: string
  order_id: string
  handler: (response: {
    razorpay_order_id: string
    razorpay_payment_id: string
    razorpay_signature: string
  }) => void
  prefill?: {
    name?: string
    email?: string
  }
  theme?: {
    color: string
  }
}

type Course = {
  _id: string
  title: string
  category: string
  duration: string
  price?: number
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
  const [paying, setPaying] = useState(false)

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    goal: "",
    message: "",
  })

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)

        const user = JSON.parse(localStorage.getItem("user") || "{}")
        const token = localStorage.getItem("token")

        const res = await axios.get(
          `${API_BASE_URL}/api/teacher/courses`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        )

        const approved = res.data.filter(
          (course: Course) => course.status === "approved"
        )

        const enrolledList: string[] = []

        for (const course of approved) {
          const check = await axios.get(
            `${API_BASE_URL}/api/student/is-enrolled/${user._id}/${course._id}`
          )

          if (check.data.enrolled) {
            enrolledList.push(course._id)
          }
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
      [e.target.name]: e.target.value,
    })
  }

  const enrollCourse = async (course: Course) => {
    if (!window.Razorpay) {
      alert("Razorpay SDK failed to load. Refresh and try again.")
      return
    }

    const token = localStorage.getItem("token")
    if (!token) {
      alert("Please login again to continue payment.")
      return
    }
    setPaying(true)

    try {
      const postCreateOrder = (baseUrl: string) =>
        axios.post(
          `${baseUrl}/api/enrollment/create-order`,
          { courseId: course._id, formData },
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        )

      let orderRes
      try {
        orderRes = await postCreateOrder(API_BASE_URL)
      } catch (initialError: unknown) {
        if (API_BASE_URL === "" && axios.isAxiosError(initialError) && initialError.request) {
          orderRes = await postCreateOrder(DIRECT_API_BASE_URL)
        } else {
          throw initialError
        }
      }

      const { order, key } = orderRes.data

      const postVerifyPayment = (baseUrl: string, response: {
        razorpay_order_id: string
        razorpay_payment_id: string
        razorpay_signature: string
      }) =>
        axios.post(
          `${baseUrl}/api/enrollment/verify-payment`,
          {
            courseId: course._id,
            ...response,
            formData,
          },
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        )

      const options: RazorpayOptions = {
        key,
        amount: order.amount,
        currency: order.currency,
        name: "Online Learning Platform",
        description: `Enroll in ${course.title}`,
        order_id: order.id,
        handler: async (response) => {
          try {
            try {
              await postVerifyPayment(API_BASE_URL, response)
            } catch (verifyError: unknown) {
              if (API_BASE_URL === "" && axios.isAxiosError(verifyError) && verifyError.request) {
                await postVerifyPayment(DIRECT_API_BASE_URL, response)
              } else {
                throw verifyError
              }
            }

            alert("Payment successful. Enrollment completed.")
            setEnrolledCourses((prev) => [...prev, course._id])
            closeForm()
          } catch (verifyError: unknown) {
            const verifyMessage =
              axios.isAxiosError(verifyError) &&
              typeof verifyError.response?.data?.message === "string"
                ? verifyError.response.data.message
                : "Payment done, but verification failed. Contact support."

            console.error("verify-payment failed:", verifyError)
            alert(verifyMessage)
          }
        },
        prefill: {
          name: formData.name,
          email: formData.email,
        },
        theme: {
          color: "#4f46e5",
        },
      }

      const razorpay = new window.Razorpay(options)
      razorpay.open()
    } catch (error: unknown) {
      let message = "Unable to start payment"

      if (axios.isAxiosError(error)) {
        if (typeof error.response?.data?.message === "string") {
          message = error.response.data.message
        } else if (error.request) {
          message =
            `Cannot reach payment server at ${API_BASE_URL || "Vite proxy (/api -> 127.0.0.1:5000)"}. Make sure backend is running and restart frontend after config changes.`
        } else if (error.message) {
          message = error.message
        }
      }

      console.error("create-order failed:", error)
      alert(message)
    } finally {
      setPaying(false)
    }
  }

  return (
    <div className="p-6 space-y-6 bg-gray-50 min-h-screen">

      {/* HEADER */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          Explore Courses 📚
        </h1>
        <p className="text-gray-500 text-sm">
          Learn new skills and grow your career
        </p>
      </div>

      {/* LOADING */}
      {loading ? (
        <p className="text-gray-500">Loading courses...</p>
      ) : courses.length === 0 ? (
        <p className="text-gray-500">No courses available yet.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

          {courses.map((course) => {
            const isEnrolled = enrolledCourses.includes(course._id)

            return (
              <div
                key={course._id}
                className="group bg-white border rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer"
              >

                {/* VIDEO / PREVIEW */}
                <div className="h-44 bg-gray-100 flex items-center justify-center relative">

                  {isEnrolled ? (
                  <video controls className="w-full h-full object-cover">
                      <source
                        src={`${API_BASE_URL}/${course.video}`}
                        type="video/mp4"
                      />
                    </video>
                  ) : (
                    <span className="text-gray-500 text-sm">
                      🔒 Enroll to access content
                    </span>
                  )}

                  {/* badge */}
                  <span className={`absolute top-3 right-3 text-xs px-3 py-1 rounded-full ${
                    isEnrolled
                      ? "bg-green-100 text-green-600"
                      : "bg-yellow-100 text-yellow-600"
                  }`}>
                    {isEnrolled ? "Enrolled" : "Locked"}
                  </span>

                </div>

                {/* CONTENT */}
                <div className="p-4 space-y-2">

                  <h2 className="text-lg font-semibold text-gray-900">
                    {course.title}
                  </h2>

                  <p className="text-sm text-gray-500">
                    {course.category}
                  </p>

                  <p className="text-xs text-gray-500">
                    👨‍🏫 {course.teacherId?.name}
                  </p>

                  <p className="text-xs text-gray-400">
                    ⏱ {course.duration}
                  </p>

                  {/* BUTTON */}
                  {isEnrolled ? (
                    <button className="w-full mt-3 py-2 rounded-xl bg-green-500 text-white">
                      Continue Learning
                    </button>
                  ) : (
                    <button
                      onClick={() => handleEnrollClick(course)}
                      className="w-full mt-3 py-2 rounded-xl bg-indigo-600 text-white hover:bg-indigo-700 transition"
                    >
                      Enroll Now
                    </button>
                  )}

                </div>

              </div>
            )
          })}

        </div>
      )}

      {/* MODAL */}
      {form && selectedCourse && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center">

          <div className="bg-white p-6 rounded-2xl w-105 space-y-3">

            <h2 className="text-xl font-semibold">
              Enroll in {selectedCourse.title}
            </h2>

            <input
              name="name"
              placeholder="Name"
              onChange={handleChange}
              className="w-full p-2 border rounded-lg"
            />

            <input
              name="email"
              placeholder="Email"
              onChange={handleChange}
              className="w-full p-2 border rounded-lg"
            />

            <input
              name="goal"
              placeholder="Goal"
              onChange={handleChange}
              className="w-full p-2 border rounded-lg"
            />

            <textarea
              name="message"
              placeholder="Message"
              onChange={handleChange}
              className="w-full p-2 border rounded-lg"
            />

            <button
              onClick={() => enrollCourse(selectedCourse)}
              disabled={paying}
              className="w-full bg-indigo-600 text-white py-2 rounded-xl hover:bg-indigo-700"
            >
              {paying ? "Processing..." : `Pay & Enroll (INR ${selectedCourse.price ?? 0})`}
            </button>

            <button
              onClick={closeForm}
              className="w-full bg-gray-200 py-2 rounded-xl"
            >
              Cancel
            </button>

          </div>

        </div>
      )}

    </div>
  )
}

export default StudentCourses
