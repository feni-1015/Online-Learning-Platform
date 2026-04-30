import StatsCard from "../components/StatsCard"
import {
  Users,
  BookOpen,
  GraduationCap,
  UserCheck
} from "lucide-react"

const Dashboard = () => {
  return (
    <div>

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">
          Admin Dashboard
        </h1>
        <p className="text-gray-500 mt-1">
          Monitor platform performance and user activity
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

        <StatsCard
          title="Total Users"
          value={120}
          icon={<Users size={20} />}
        />

        <StatsCard
          title="Total Courses"
          value={35}
          icon={<BookOpen size={20} />}
        />

        <StatsCard
          title="Total Enrollments"
          value={420}
          icon={<GraduationCap size={20} />}
        />

        <StatsCard
          title="Total Teachers"
          value={12}
          icon={<UserCheck size={20} />}
        />

      </div>

    </div>
  )
}

export default Dashboard