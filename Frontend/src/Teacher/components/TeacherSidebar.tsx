import {
    House,
    BookOpen,
    UsersRound,
    LayersPlus
} from "lucide-react"

import { Link } from "react-router-dom"

const Sidebar = () => {

   
    return (
        <div className="h-screen w-1/6 bg-blue-400 text-gray-800 font-medium p-5 flex flex-col justify-between">

            <div className="flex flex-col gap-5">

                <h1
                    className="font-bold text-2xl mask-b-from-green-50"
                >
                    Online Learning Platform
                </h1>

                {/* Dashboard */}
                <Link
                    to="/teacher"
                    className="flex gap-2 p-2 hover:bg-blue-500 rounded-xl"
                >
                    <House size={20} />
                    Dashboard
                </Link>

                {/* My Courses */}
                <Link
                    to="/teacher/courses"
                    className="flex gap-2 p-2 hover:bg-blue-500 rounded-xl"
                >
                    <BookOpen size={20} />
                    My Courses
                </Link>

                {/* Create Course */}
                <Link
                    to="/teacher/create-course"
                    className="flex gap-2 p-2 hover:bg-blue-500 rounded-xl"
                >
                    <LayersPlus size={20} color="#1e2939" />
                    + Create Course
                </Link>

                {/* Students */}
                <Link
                    to="/teacher/students"
                    className="flex gap-2 p-2 hover:bg-blue-500 rounded-xl"
                >
                    <UsersRound size={20} />
                    Students
                </Link>


            </div>

        </div>
    )
}

export default Sidebar