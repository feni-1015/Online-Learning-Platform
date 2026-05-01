import { Navigate } from "react-router-dom"

interface Props {
  children: React.ReactNode
  role: string
}

const ProtectedRoute = ({ children, role }: Props) => {
  const token = localStorage.getItem("token")
  if (!token) {
    return <Navigate to="/login" replace />
  }

  let user: { role?: string } | null = null
  try {
    user = JSON.parse(localStorage.getItem("user") || "null")
  } catch {
    localStorage.removeItem("token")
    localStorage.removeItem("user")
    return <Navigate to="/login" replace />
  }

  //  not logged in
  if (!user) {
    return <Navigate to="/login" replace />
  }

  //  wrong role
  if (user.role !== role) {
    return <Navigate to="/login" replace />
  }

  //  allowed
  return children
}

export default ProtectedRoute
