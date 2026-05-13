import { useEffect, useState } from "react"
import axios from "axios"
import { Trash2, Users } from "lucide-react"

interface User {
  _id: string
  name: string
  email: string
  role: string
}

const UsersTable = () => {
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")

  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.role.toLowerCase().includes(searchTerm.toLowerCase())
  )

  useEffect(() => {
    const loadUsers = async () => {
      try {
        const response = await axios.get("http://localhost:5000/api/users")
        setUsers(response.data.users)
      } catch (error) {
        console.log(error)
      } finally {
        setLoading(false)
      }
    }

    loadUsers()
  }, [])

  const deleteUser = async (id: string, role: string) => {
    try {
      if (role === "admin") {
        alert("Cannot delete admin")
        return
      }

      const confirmDelete = window.confirm("Are you sure you want to delete this user?")
      if (!confirmDelete) return

      await axios.delete(`http://localhost:5000/api/users/${id}`)
      setUsers((prev) => prev.filter((user) => user._id !== id))
    } catch (error) {
      console.log(error)
    }
  }

  const getRoleStyle = (role: string) => {
    switch (role) {
      case "admin":
        return "bg-red-100 text-red-600"
      case "teacher":
        return "bg-blue-100 text-blue-600"
      default:
        return "bg-green-100 text-green-600"
    }
  }

  return (
    <section className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="flex items-center gap-2 text-2xl font-bold text-gray-800 sm:text-3xl">
          <Users size={24} />
          Manage Users
        </h1>

        <input
          type="text"
          placeholder="Search users..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="min-h-11 w-full rounded-xl border px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 sm:max-w-xs"
        />
      </div>

      {loading ? (
        <div className="flex h-40 items-center justify-center">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-500 border-t-transparent" />
        </div>
      ) : users.length === 0 ? (
        <div className="py-10 text-center text-gray-500">No users found</div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white shadow-sm">
          <table className="min-w-170 w-full">
            <thead>
              <tr className="bg-gray-50 text-left text-gray-600">
                <th className="p-4 font-semibold">Name</th>
                <th className="p-4 font-semibold">Email</th>
                <th className="p-4 font-semibold">Role</th>
                <th className="p-4 font-semibold">Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredUsers.length === 0 ? (
                <tr>
                  <td colSpan={4} className="py-6 text-center text-gray-500">No users found</td>
                </tr>
              ) : (
                filteredUsers.map((user) => (
                  <tr key={user._id} className="border-t transition hover:bg-gray-50">
                    <td className="p-4 font-medium">{user.name}</td>
                    <td className="p-4 text-gray-600">{user.email}</td>
                    <td className="p-4">
                      <span className={`rounded-full px-3 py-1 text-sm font-medium ${getRoleStyle(user.role)}`}>
                        {user.role}
                      </span>
                    </td>
                    <td className="p-4">
                      <button
                        onClick={() => deleteUser(user._id, user.role)}
                        className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-red-500 px-3 py-1 text-white transition hover:bg-red-600"
                      >
                        <Trash2 size={16} />
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}

export default UsersTable
