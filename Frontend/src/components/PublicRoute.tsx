import { Navigate } from "react-router-dom"

interface Props {
  children: React.ReactNode
}

const PublicRoute = ({ children }: Props) => {
  const token = localStorage.getItem("token")
  const userRaw = localStorage.getItem("user")

  if (!token || !userRaw) {
    return children
  }

  try {
    const user = JSON.parse(userRaw)
    if (user?.role === "admin") return <Navigate to="/admin" replace />
    if (user?.role === "student") return <Navigate to="/student" replace />
    if (user?.role === "teacher") return <Navigate to="/teacher" replace />
  } catch {
    localStorage.removeItem("token")
    localStorage.removeItem("user")
    return children
  }

  return children
}

export default PublicRoute

