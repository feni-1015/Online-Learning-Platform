import { Bell, LogOut } from "lucide-react"
import { Routes, Route, useNavigate } from "react-router-dom"
import Reports from "../pages/Reports"
import Dashboard from "../pages/Dashboard"
import User from "../pages/User"
import ManageCourses from "../pages/ManageCourses"

const Admin = () => {

  const navigate = useNavigate()

  const handleLogout = () => {

    // remove stored login data
    localStorage.removeItem("token")
    localStorage.removeItem("user")

    // redirect to login page
    navigate("/login")

  }
  return (
    <div className="w-full h-screen bg-gray-100">
      <nav className=" flex bg-blue-300 p-5 items-center">
        <div className="flex justify-between w-full">
          <h3 className="font-medium text-xl">DashBoard</h3>
        <div className="border rounded p-2 cursor-pointer active:scale-95 mr-5"><Bell size={20} color="#1e2939" strokeWidth={2.25} /></div>
        </div>
        {/* Logout Button */}
        <button
          onClick={handleLogout}
          className="flex gap-2 p-2 bg-red-500 text-white rounded-xl hover:bg-red-600"
        >
          <LogOut size={20} />
          Logout
        </button>
      </nav>

      <Routes>

        <Route path="/" element={<Dashboard />} />
        <Route path="/user" element={<User />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/courses" element={<ManageCourses />} />

      </Routes>

    </div>
  )
}

export default Admin  