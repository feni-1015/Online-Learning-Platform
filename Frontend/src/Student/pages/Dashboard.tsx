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

        if (!userData) {
          console.log("User not found")
          return
        }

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
    <div className="p-6 space-y-8 bg-gray-50 min-h-screen">

      {/* HERO */}
      <div className="bg-linear-to-r from-indigo-600 to-purple-600 text-white p-6 rounded-2xl shadow-md">
        <h1 className="text-2xl font-bold">Welcome Back 👋</h1>
        <p className="text-sm text-white/80 mt-1">
          Continue your learning journey and complete your goals today.
        </p>
      </div>

      {/* STATS */}
      {loading ? (
        <p className="text-gray-500">Loading dashboard...</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <StudentCard title="Enrolled Courses" value={stats.enrolledCourses} />
          <StudentCard title="Completed Courses" value={stats.completedCourses} />
          <StudentCard title="Hours Studied" value={stats.hoursStudied} />
        </div>
      )}

      {/* MAIN GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* CONTINUE LEARNING (UPDATED) */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border p-5">

          <h2 className="text-lg font-semibold mb-5">
            Continue Learning 📚
          </h2>

          <div className="space-y-4">

            {/* COURSE CARD */}
            <div className="p-4 border rounded-xl transition-all duration-300 hover:shadow-lg hover:-translate-y-1 cursor-pointer">

              <div className="flex justify-between items-center">
                <h3 className="font-medium text-gray-800">
                  React Basics
                </h3>
                <span className="text-sm text-gray-500">60%</span>
              </div>

              <div className="w-full bg-gray-200 h-2 rounded-full mt-3 overflow-hidden">
                <div className="w-[60%] h-2 bg-indigo-600 rounded-full transition-all duration-300"></div>
              </div>

              <p className="text-xs text-gray-500 mt-2">
                Keep going — you're halfway there 🚀
              </p>

            </div>

            {/* COURSE CARD */}
            <div className="p-4 border rounded-xl transition-all duration-300 hover:shadow-lg hover:-translate-y-1 cursor-pointer">

              <div className="flex justify-between items-center">
                <h3 className="font-medium text-gray-800">
                  JavaScript Fundamentals
                </h3>
                <span className="text-sm text-gray-500">80%</span>
              </div>

              <div className="w-full bg-gray-200 h-2 rounded-full mt-3 overflow-hidden">
                <div className="w-[80%] h-2 bg-green-500 rounded-full"></div>
              </div>

              <p className="text-xs text-gray-500 mt-2">
                Almost finished 🔥
              </p>

            </div>

          </div>

        </div>

        {/* QUICK ACTIONS */}
        <div className="bg-white rounded-2xl shadow-sm border p-5">

          <h2 className="text-lg font-semibold mb-4">
            Quick Actions ⚡
          </h2>

          <div className="space-y-3">

            <button className="w-full px-4 py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 hover:shadow-md transition">
              Browse Courses
            </button>

            <button className="w-full px-4 py-3 bg-gray-100 text-gray-800 rounded-xl hover:bg-gray-200 hover:shadow-sm transition">
              My Courses
            </button>

            <button className="w-full px-4 py-3 bg-gray-100 text-gray-800 rounded-xl hover:bg-gray-200 hover:shadow-sm transition">
              View Certificates
            </button>

          </div>

        </div>

      </div>

    </div>
  )
}

export default Dashboard