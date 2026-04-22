import Sidebar from "../Student/components/Sidebar"
import StudentNavbar from "../Student/components/StudentNavbar"

const StudentDashboard = () => {
  return (
    <div className="flex">
    <Sidebar />
    <StudentNavbar />
    </div>
  )
}

export default StudentDashboard