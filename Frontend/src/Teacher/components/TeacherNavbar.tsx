import { Bell, LogOut } from "lucide-react"
import { Routes, Route, useNavigate } from "react-router-dom"

import Dashboard from "../pages/Dashboard"
import MyCourses from "../pages/MyCourses"
import Students from "../pages/Students"
import CreateCourse from "../pages/CreateCourse"

const Teacher = () => {

  const navigate = useNavigate()

  const handleLogout = () => {

    // remove stored login data
    localStorage.removeItem("token")
    localStorage.removeItem("user")

    // redirect to login page
    navigate("/login")

  }


  return (
    <div className="w-full">

      {/* Navbar */}
      <nav className="flex bg-blue-300 p-5 items-center">
        <div className="flex justify-between w-full">
          <h3 className="font-medium text-xl">
            Teacher Dashboard
          </h3>

          <div className="border rounded p-2 cursor-pointer active:scale-95 mr-5">
            <Bell
              size={20}
              color="#1e2939"
              strokeWidth={2.25}
            />
          </div>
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

      {/* Routes */}
      <Routes>

        <Route
          path="/"
          element={<Dashboard />}
        />

        <Route
          path="/courses"
          element={<MyCourses />}
        />

        <Route
          path="/create-course"
          element={<CreateCourse />}
        />
        
        <Route
          path="/students"
          element={<Students />}
        />

      </Routes>

    </div>
  )
}

export default Teacher