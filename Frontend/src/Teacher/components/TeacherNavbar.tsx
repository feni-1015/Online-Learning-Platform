import { Bell, LogOut, Menu } from "lucide-react"
import { Routes, Route, useNavigate } from "react-router-dom"

import Dashboard from "../pages/Dashboard"
import MyCourses from "../pages/MyCourses"
import Students from "../pages/Students"
import CreateCourse from "../pages/CreateCourse"
import Assignments from "../pages/UploadMaterial"

interface TeacherProps {
  onMenuClick: () => void
}

const Teacher = ({ onMenuClick }: TeacherProps) => {
  const navigate = useNavigate()

  const handleLogout = () => {
    localStorage.removeItem("token")
    localStorage.removeItem("user")
    navigate("/login", { replace: true })
  }

  return (
    <main className="w-full min-w-0 bg-gray-50">
      <nav className="sticky top-0 z-20 border-b border-slate-800 bg-slate-900/95 backdrop-blur">
        <div className="container mx-auto flex items-center justify-between gap-3 px-4 py-3 md:px-6">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onMenuClick}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700 text-slate-200 transition hover:bg-slate-800 md:hidden"
              aria-label="Open menu"
            >
              <Menu size={20} />
            </button>
            <h3 className="text-base font-semibold text-white sm:text-lg">Teacher Dashboard</h3>
          </div>

          <div className="flex items-center gap-3">
            <button className="rounded-full p-2 text-slate-300 transition hover:bg-slate-800 hover:text-white">
              <Bell size={20} />
            </button>

            <button
              onClick={handleLogout}
              className="inline-flex min-h-10 items-center gap-2 rounded-xl bg-rose-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-rose-600"
            >
              <LogOut size={18} />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-4 md:px-6 md:py-6">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/courses" element={<MyCourses />} />
          <Route path="/create-course" element={<CreateCourse />} />
          <Route path="/students" element={<Students />} />
          <Route path="/assignments" element={<Assignments />} />
        </Routes>
      </div>
    </main>
  )
}

export default Teacher
