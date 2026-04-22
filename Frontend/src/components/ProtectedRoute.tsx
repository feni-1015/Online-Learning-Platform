import { Navigate } from "react-router-dom"

interface Props {
  children: React.ReactNode
  role: string
}

const ProtectedRoute = ({ children, role }: Props) => {

  const user = JSON.parse(localStorage.getItem("user") || "null")

  //  not logged in
  if (!user) {
    return <Navigate to="/login" />
  }

  //  wrong role
  if (user.role !== role) {
    return <Navigate to="/login" />
  }

  //  allowed
  return children
}

export default ProtectedRoute