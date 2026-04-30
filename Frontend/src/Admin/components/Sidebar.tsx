import {
  BookOpen,
  ChartNoAxesColumnIncreasing,
  House,
  UsersRound
} from "lucide-react"

import { useState } from "react"
import { Link, useLocation } from "react-router-dom"

interface User {
  name: string
  email: string
  role: string
}

const Sidebar = () => {

  const location = useLocation()

  const [user] = useState<User | null>(() => {
    const storedUser = localStorage.getItem("user")
    return storedUser ? JSON.parse(storedUser) : null
  })

  const navItem = (path: string) =>
    location.pathname === path
      ? "bg-indigo-600 text-white shadow-md"
      : "text-gray-300 hover:bg-gray-800"

  return (
    <div className="h-screen w-64 bg-gray-900 text-gray-200 flex flex-col justify-between p-5 border-r border-gray-800">

      {/* Logo */}
      <div className="flex flex-col gap-2">

        <h1 className="text-xl font-bold text-white mb-6">
         🎓 Learning Platform
        </h1>

        <Link
          to="/admin"
          className={`flex items-center gap-3 px-4 py-2 rounded-xl transition ${navItem("/admin")}`}
        >
          <House size={20} />
          Dashboard
        </Link>

        <Link
          to="/admin/user"
          className={`flex items-center gap-3 px-4 py-2 rounded-xl transition ${navItem("/admin/user")}`}
        >
          <UsersRound size={20} />
          Manage Users
        </Link>

        <Link
          to="/admin/reports"
          className={`flex items-center gap-3 px-4 py-2 rounded-xl transition ${navItem("/admin/reports")}`}
        >
          <ChartNoAxesColumnIncreasing size={20} />
          Reports
        </Link>

        <Link
          to="/admin/courses"
          className={`flex items-center gap-3 px-4 py-2 rounded-xl transition ${navItem("/admin/courses")}`}
        >
          <BookOpen size={20} />
          Manage Courses
        </Link>

      </div>

      {/* User Profile */}
      <div className="border-t border-gray-800 pt-4 flex items-center gap-3">

        <div className="w-10 h-10 rounded-full bg-indigo-600 text-white flex items-center justify-center font-semibold">
          {user?.name
            ?.split(" ")
            .map((n: string) => n[0])
            .join("")}
        </div>

        <div>
          <p className="text-sm font-semibold text-white">
            {user?.name}
          </p>
          <p className="text-xs text-gray-400">
            {user?.role}
          </p>
        </div>

      </div>

    </div>
  )
}

export default Sidebar