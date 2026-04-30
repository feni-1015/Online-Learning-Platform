import TeacherCard from "../components/TeacherCard"
import { BookOpen, Clock, ClipboardList, Award } from "lucide-react"

const Dashboard = () => {
  return (
    <div className=" bg-gray-50 p-6">

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">
          Teacher Dashboard
        </h1>
        <p className="text-gray-500 mt-1">
          Track your teaching performance and course activity
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

        <TeacherCard
          title="Enrolled Courses"
          value={5}
          icon={<BookOpen size={20} />}
          trend="+2 this month"
        />

        <TeacherCard
          title="Hours Taught"
          value={120}
          icon={<Clock size={20} />}
          trend="+18 hrs this week"
        />

        <TeacherCard
          title="Assignments Done"
          value={150}
          icon={<ClipboardList size={20} />}
          trend="High activity"
        />

        <TeacherCard
          title="Certificates"
          value={5}
          icon={<Award size={20} />}
          trend="Growing"
        />

      </div>

      {/* Bottom Section */}
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* Activity */}
        <div className="bg-white rounded-2xl shadow-sm border p-5 hover:shadow-md transition">
          <h2 className="text-lg font-semibold text-gray-700 mb-4">
            Recent Activity
          </h2>

          <ul className="space-y-3 text-sm text-gray-600">
            <li>✔ New student enrolled in "Data Science"</li>
            <li>✔ You uploaded a new lecture</li>
            <li>✔ Course "Web Dev" got approved</li>
          </ul>
        </div>

        {/* Quick Panel */}
        <div className="bg-linear-to-br from-indigo-600 to-purple-600 text-white rounded-2xl shadow-lg p-5">

          <h2 className="text-lg font-semibold mb-4">
            Quick Actions ⚡
          </h2>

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