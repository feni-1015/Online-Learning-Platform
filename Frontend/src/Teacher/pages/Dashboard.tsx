import TeacherCard from "../components/TeacherCard"

const Dashboard = () => {
  return (
    <div className="p-6">

      <h1 className="text-2xl font-bold mb-6">
        Teacher Dashboard
      </h1>

      <div className="grid grid-cols-4 gap-5">

        <TeacherCard
          title="Enrolled Courses"
          value={5}
        />

        <TeacherCard
          title="Hours Learned"
          value={120}
        />

        <TeacherCard
          title="Assignments Done"
          value={150}
        />

        <TeacherCard
          title="Certificates"
          value={5}
        />

      </div>

    </div>
  )
}

export default Dashboard