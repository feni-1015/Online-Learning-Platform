import {
  House,
  BookOpen,
  UsersRound,
  LayersPlus,
  FileText
} from "lucide-react"

import { useState } from "react"
import { Link, useLocation } from "react-router-dom"

interface User {
  name: string
  email: string
  role: string
}

interface SidebarProps {
  isOpen: boolean
  onClose: () => void
}

const Sidebar = ({ isOpen, onClose }: SidebarProps) => {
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
    <>
      <div
        className={`fixed inset-0 z-30 bg-black/40 transition md:hidden ${isOpen ? "opacity-100" : "pointer-events-none opacity-0"}`}
        onClick={onClose}
      />

      <aside
        className={`fixed inset-y-0 left-0 z-40 w-72 max-w-[85vw] border-r border-gray-800 bg-gray-900 p-5 text-gray-200 transition-transform duration-300 md:sticky md:top-0 md:h-screen md:w-64 md:translate-x-0 ${isOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="flex h-full flex-col justify-between">
          <div className="flex flex-col gap-2">
            <h1 className="mb-6 text-xl font-bold text-white">Learning Platform</h1>

            <Link to="/teacher" onClick={onClose} className={`flex items-center gap-3 rounded-xl px-4 py-2 transition ${navItem("/teacher")}`}>
              <House size={20} />
              Dashboard
            </Link>

            <Link to="/teacher/create-course" onClick={onClose} className={`flex items-center gap-3 rounded-xl px-4 py-2 transition ${navItem("/teacher/create-course")}`}>
              <LayersPlus size={20} />
              Create Course
            </Link>

            <Link to="/teacher/courses" onClick={onClose} className={`flex items-center gap-3 rounded-xl px-4 py-2 transition ${navItem("/teacher/courses")}`}>
              <BookOpen size={20} />
              My Courses
            </Link>

            <Link to="/teacher/students" onClick={onClose} className={`flex items-center gap-3 rounded-xl px-4 py-2 transition ${navItem("/teacher/students")}`}>
              <UsersRound size={20} />
              Students
            </Link>

            <Link to="/teacher/assignments" onClick={onClose} className={`flex items-center gap-3 rounded-xl px-4 py-2 transition ${navItem("/teacher/assignments")}`}>
              <FileText size={20} />
              Assignments
            </Link>
          </div>

          <div className="flex items-center gap-3 border-t border-gray-800 pt-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-500 font-semibold text-white">
              {user?.name?.split(" ").map((n: string) => n[0]).join("")}
            </div>

            <div className="leading-tight">
              <p className="text-sm font-semibold text-white">{user?.name}</p>
              <p className="text-xs text-gray-400">{user?.role}</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  )
}

export default Sidebar
