import Admin from "../Admin/components/Admin"
import Sidebar from "../Admin/components/Sidebar"

const AdminDashboard = () => {
  return (
    <div className="flex ">
      <Sidebar/>
      <Admin />
    </div>
  )
}

export default AdminDashboard 