import { useState } from "react"
import Teacher from "../Teacher/components/TeacherNavbar"
import TeacherSidebar from "../Teacher/components/TeacherSidebar"

const TeacherDashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
  <div className="relative flex min-h-screen bg-slate-50">
    <TeacherSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
    <Teacher onMenuClick={() => setSidebarOpen((prev) => !prev)} />
  </div>
  )
}

export default TeacherDashboard 
