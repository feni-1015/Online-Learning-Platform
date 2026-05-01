import { Bell, LogOut } from "lucide-react"
import { Routes, Route, useNavigate } from "react-router-dom"

import Reports from "../pages/Reports"
import Dashboard from "../pages/Dashboard"
import User from "../pages/User"
import ManageCourses from "../pages/ManageCourses"

const Admin = () => {

  const navigate = useNavigate()

  const handleLogout = () => {
    localStorage.removeItem("token")
    localStorage.removeItem("user")
    navigate("/login", { replace: true })
  }

  return (
    <div className="min-h-screen bg-gray-50 w-full">

      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-gray-900 border-b border-gray-800 px-6 py-4 flex items-center justify-between text-gray-200">
        <h3 className="font-semibold text-lg text-white">
          Admin Dashboard
        </h3>

        <div className="flex items-center gap-4">

          <div className="relative p-2 rounded-full hover:bg-gray-100 cursor-pointer transition">
            <Bell size={20} className="text-gray-300 hover:text-white transition" />
            {/* <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span> */}
          </div>

          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2 bg-red-500/90 text-white text-sm rounded-xl hover:bg-red-600 active:scale-95 transition"
          >
            <LogOut size={18} />
            Logout
          </button>

        </div>

      </nav>

      {/* Page Content */}
      <div id="nav" className="p-6 h-[calc(100vh-150px)]">

        <Routes>

          <Route path="/" element={<Dashboard />} />
          <Route path="/user" element={<User />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/courses" element={<ManageCourses />} />

        </Routes>

      </div>

    </div>
  )
}

export default Admin
