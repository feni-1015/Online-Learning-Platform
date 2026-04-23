import { BookOpen, ChartNoAxesColumnIncreasing, House, UsersRound } from "lucide-react"
import { useState } from "react"
import { Link } from "react-router-dom"


interface User {
  name: string
  email: string
  role: string
}
const Sidebar = () => {

  const [user] = useState<User | null>(() => {
    const storedUser = localStorage.getItem("user")
    return storedUser ? JSON.parse(storedUser) : null
  })

  return (
    <div className="h-screen w-1/6 bg-blue-400 text-gray-800 font-medium p-5 flex flex-col gap-5">
      <h1
        className="font-bold text-2xl mask-b-from-blue-50"
      >
        Online Learning Platform
      </h1>
      <Link
        to="/admin"
        className="flex gap-2 p-2 cursor-pointer active:border active:rounded-2xl"
      >
        <House size={20} color="#1e2939" strokeWidth={2.25} />
        Dashboard
      </Link>
      <Link
        to="/admin/user"
        className="flex gap-2 p-2 cursor-pointer active:border active:rounded-2xl"
      >
        <UsersRound size={20} color="#1e2939" strokeWidth={2.25} />
        Manage Users
      </Link>
      <Link
        to="/admin/reports"
        className="flex gap-2 p-2 cursor-pointer active:border active:rounded-2xl"
      >
        <ChartNoAxesColumnIncreasing size={20} color="#1e2939" strokeWidth={2.25} />
        Reports
      </Link>
      <Link
        to="/admin/courses"
        className="flex gap-2 p-2 cursor-pointer active:border active:rounded-2xl"
      >
        <BookOpen size={20} color="#1e2939" strokeWidth={2.25} />
        Manage Courses
      </Link>


      {/* User Profile */}

      <div className="mt-auto border-t pt-5 flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-blue-500 text-white flex items-center justify-center font-bold">
          {user?.name
            ?.split(" ")
            .map((n: string) => n[0])
            .join("")
          }
        </div>
        <div>
          <p>{user?.name}</p>
        </div>
      </div>
    </div>
  )
}

export default Sidebar