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

const Sidebar = () => {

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
        <div className="h-screen w-64 bg-gray-900 text-gray-200 flex flex-col justify-between p-5 border-r border-gray-800">

            {/* Top */}
            <div className="flex flex-col gap-2">

                <h1 className="text-xl font-bold text-white mb-6">
                    🎓 Learning Platform
                </h1>

                <Link
                    to="/teacher"
                    className={`flex items-center gap-3 px-4 py-2 rounded-xl transition ${navItem("/teacher")}`}
                >
                    <House size={20} />
                    Dashboard
                </Link>

                <Link
                    to="/teacher/create-course"
                    className={`flex items-center gap-3 px-4 py-2 rounded-xl transition ${navItem("/teacher/create-course")}`}
                >
                    <LayersPlus size={20} />
                    Create Course
                </Link>

                <Link
                    to="/teacher/courses"
                    className={`flex items-center gap-3 px-4 py-2 rounded-xl transition ${navItem("/teacher/courses")}`}
                >
                    <BookOpen size={20} />
                    My Courses
                </Link>

                <Link
                    to="/teacher/students"
                    className={`flex items-center gap-3 px-4 py-2 rounded-xl transition ${navItem("/teacher/students")}`}
                >
                    <UsersRound size={20} />
                    Students
                </Link>

                <Link
                    to="/teacher/assignments"
                    className={`flex items-center gap-3 px-4 py-2 rounded-xl transition ${navItem("/teacher/assignments")}`}
                >
                    <FileText size={20} />
                    Assignments
                </Link>

            </div>

            {/* Bottom User */}
            <div className="border-t border-gray-800 pt-4 flex items-center gap-3">

                <div className="w-10 h-10 rounded-full bg-indigo-500 text-white flex items-center justify-center font-semibold">
                    {user?.name
                        ?.split(" ")
                        .map((n: string) => n[0])
                        .join("")
                    }
                </div>

                <div className="leading-tight">
                    <p className="text-sm font-semibold text-white">
                        {user?.name}
                    </p>
                    <p className="text-xs text-gray-400">
                        {user?.role}
                    </p>
                </div>

            </div>

        </div>
    )
}

export default Sidebar