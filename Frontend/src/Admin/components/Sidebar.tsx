import { ChartNoAxesColumnIncreasing, House, UsersRound } from "lucide-react"
import { Link } from "react-router-dom"

const Sidebar = () => {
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
    </div>
  )
}

export default Sidebar