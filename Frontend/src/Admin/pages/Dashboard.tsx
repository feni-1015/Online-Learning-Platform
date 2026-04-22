import StatsCard from "../components/StatsCard"

const Dashboard = () => {
  return (
    <div className="p-6">

      <h1 className="text-2xl font-bold mb-6">
        Admin Dashboard
      </h1>

      <div className="grid grid-cols-4 gap-5">

        <StatsCard
          title="Total Users"
          value={120}
        />

        <StatsCard
          title="Total Courses"
          value={35}
        />

        <StatsCard
          title="Total Enrollments"
          value={420}
        />

        <StatsCard
          title="Total Teachers"
          value={12}
        />

      </div>

    </div>
  )
}

export default Dashboard