import { useState } from "react"
import Admin from "../Admin/components/Admin"
import Sidebar from "../Admin/components/Sidebar"

const AdminDashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="relative flex min-h-screen bg-slate-50">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <Admin onMenuClick={() => setSidebarOpen((prev) => !prev)} />
    </div>
  )
}

export default AdminDashboard 
