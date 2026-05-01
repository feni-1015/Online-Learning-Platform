import { Bell, LogOut } from "lucide-react"
import { Routes, Route, useNavigate } from "react-router-dom"

import Dashboard from "../pages/Dashboard"
import MyCourse from "../pages/MyCourse"
import Materials from "../pages/Materials"

const StudentNavbar = () => {

  const navigate = useNavigate()

  const handleLogout = () => {
    localStorage.removeItem("token")
    localStorage.removeItem("user")
    navigate("/login", { replace: true })
  }

  return (
    <div id="studentNavbar" className="h-[calc(100vh-20px)] overflow-scroll bg-gray-50 w-full">

      {/* TOP NAVBAR */}
      <nav className="sticky top-0 z-50 bg-gray-900 border-b border-gray-800 px-6 py-4 flex items-center justify-between text-gray-200">

        {/* Left Title */}
        <h3 className="font-semibold text-lg text-white">
          Student Dashboard
        </h3>

        {/* Right Actions */}
        <div className="flex items-center gap-4">

          {/* Notification */}
          <div className="relative p-2 rounded-full hover:bg-gray-800 cursor-pointer transition">
            <Bell size={20} className="text-gray-300 hover:text-white transition" />

            {/* Notification Dot */}
            {/* <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span> */}
          </div>

          {/* Logout */}
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2 bg-red-500/90 text-white text-sm rounded-xl hover:bg-red-600 active:scale-95 transition"
          >
            <LogOut size={18} />
            Logout
          </button>

        </div>

      </nav>

      {/* PAGE CONTENT */}
      <div className="p-6">

        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/courses" element={<MyCourse />} />
          <Route path="/materials" element={<Materials />} />
        </Routes>

      </div>

    </div>
  )
}

export default StudentNavbar
