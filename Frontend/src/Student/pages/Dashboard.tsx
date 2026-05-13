import StudentCard from "../components/StudentCard"
import { getStudentDashboard } from "../../services/studentAPI"
import { useEffect, useState } from "react"

const Dashboard = () => {
  const [stats, setStats] = useState({
    enrolledCourses: 0,
    completedCourses: 0,
    hoursStudied: 0
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        const userData = localStorage.getItem("user")
        if (!userData) return

        const user = JSON.parse(userData)
        const data = await getStudentDashboard(user._id)
        setStats(data)
      } catch (err) {
        console.log(err)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  return (
    <div className="space-y-5 md:space-y-7">
      <section className="rounded-2xl bg-linear-to-r from-indigo-600 to-sky-600 p-5 text-white shadow-md md:p-7">
        <h1 className="text-2xl font-bold sm:text-3xl">Welcome Back</h1>
        <p className="mt-2 max-w-xl text-sm text-white/90 sm:text-base">
          Continue your learning journey and complete your goals today.
        </p>
      </section>

      {loading ? (
        <p className="text-sm text-gray-500">Loading dashboard...</p>
      ) : (
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <StudentCard title="Enrolled Courses" value={stats.enrolledCourses} />
          <StudentCard title="Completed Courses" value={stats.completedCourses} />
          <StudentCard title="Hours Studied" value={stats.hoursStudied} />
        </section>
      )}

      <section className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        <div className="xl:col-span-2 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm md:p-5">
          <h2 className="mb-4 text-lg font-semibold text-gray-800">Continue Learning</h2>

          <div className="space-y-4">
            <div className="cursor-pointer rounded-xl border border-gray-200 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md">
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-medium text-gray-800">React Basics</h3>
                <span className="text-sm text-gray-500">60%</span>
              </div>
              <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-gray-200">
                <div className="h-2 w-[60%] rounded-full bg-indigo-600" />
              </div>
              <p className="mt-2 text-xs text-gray-500">Keep going, you are halfway there.</p>
            </div>

            <div className="cursor-pointer rounded-xl border border-gray-200 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md">
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-medium text-gray-800">JavaScript Fundamentals</h3>
                <span className="text-sm text-gray-500">80%</span>
              </div>
              <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-gray-200">
                <div className="h-2 w-[80%] rounded-full bg-emerald-500" />
              </div>
              <p className="mt-2 text-xs text-gray-500">Almost finished.</p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm md:p-5">
          <h2 className="mb-4 text-lg font-semibold text-gray-800">Quick Actions</h2>
          <div className="space-y-3">
            <button className="min-h-11 w-full rounded-xl bg-indigo-600 px-4 py-3 text-sm font-medium text-white transition hover:bg-indigo-700">
              Browse Courses
            </button>
            <button className="min-h-11 w-full rounded-xl bg-gray-100 px-4 py-3 text-sm font-medium text-gray-800 transition hover:bg-gray-200">
              My Courses
            </button>
            <button className="min-h-11 w-full rounded-xl bg-gray-100 px-4 py-3 text-sm font-medium text-gray-800 transition hover:bg-gray-200">
              View Certificates
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Dashboard
