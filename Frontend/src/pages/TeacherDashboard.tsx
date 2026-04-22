import Teacher from "../Teacher/components/TeacherNavbar"
import TeacherSidebar from "../Teacher/components/TeacherSidebar"

const TeacherDashboard = () => {
  return (
  <div className="flex">
    <TeacherSidebar />
    <Teacher />
  </div>
  )
}

export default TeacherDashboard 