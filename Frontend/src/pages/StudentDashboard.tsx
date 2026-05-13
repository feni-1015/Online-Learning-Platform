import { useState } from "react"
import Sidebar from "../Student/components/Sidebar"
import StudentNavbar from "../Student/components/StudentNavbar"

const StudentDashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="relative flex min-h-screen bg-slate-50">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <StudentNavbar onMenuClick={() => setSidebarOpen((prev) => !prev)} />
    </div>
  )
}

export default StudentDashboard
