import TeacherCard from "../components/TeacherCard"
import { BookOpen, Clock, ClipboardList, Award } from "lucide-react"

const Dashboard = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800 sm:text-3xl">Teacher Dashboard</h1>
        <p className="mt-1 text-sm text-gray-500 sm:text-base">Track your teaching performance and course activity</p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <TeacherCard title="Enrolled Courses" value={5} icon={<BookOpen size={20} />} trend="+2 this month" />
        <TeacherCard title="Hours Taught" value={120} icon={<Clock size={20} />} trend="+18 hrs this week" />
        <TeacherCard title="Assignments Done" value={150} icon={<ClipboardList size={20} />} trend="High activity" />
        <TeacherCard title="Certificates" value={5} icon={<Award size={20} />} trend="Growing" />
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:shadow-md">
          <h2 className="mb-4 text-lg font-semibold text-gray-700">Recent Activity</h2>
          <ul className="space-y-3 text-sm text-gray-600">
            <li>✔ New student enrolled in Data Science</li>
            <li>✔ You uploaded a new lecture</li>
            <li>✔ Course Web Dev got approved</li>
          </ul>
        </div>

        <div className="rounded-2xl bg-linear-to-br from-indigo-600 to-sky-600 p-5 text-white shadow-lg">
          <h2 className="mb-4 text-lg font-semibold">Quick Actions</h2>
          <div className="space-y-2 text-sm opacity-90">
            <p>➕ Create New Course</p>
            <p>📤 Upload Lecture Video</p>
            <p>📝 Review Assignments</p>
            <p>📊 View Analytics</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
