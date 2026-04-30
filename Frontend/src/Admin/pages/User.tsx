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

  const filteredUsers = users.filter((user) =>
  user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
  user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
  user.role.toLowerCase().includes(searchTerm.toLowerCase())
)

  useEffect(() => {

    const loadUsers = async () => {

      try {

        const response = await axios.get(
          "http://localhost:5000/api/users"
        )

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

      const confirmDelete = window.confirm(
        "Are you sure you want to delete this user?"
      )

      if (!confirmDelete) return

      await axios.delete(
        `http://localhost:5000/api/users/${id}`
      )

      setUsers(prev =>
        prev.filter(user => user._id !== id)
      )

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
    <div className="p-6">

      {/* Header */}
<div className="flex justify-between items-center mb-6">

  <h1 className="text-3xl font-bold flex items-center gap-2 text-gray-800">
    <Users size={24} />
    Manage Users
  </h1>

  <div className="relative">

    <input
      type="text"
      placeholder="Search users..."
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
      className="pl-10 pr-4 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 w-64"
    />

    <span className="absolute left-3 top-2.5 text-gray-400">
      🔍
    </span>

  </div>

</div>


      {/* Loading */}

      {loading ? (

        <div className="flex justify-center items-center h-40">
          <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
        </div>

      ) : users.length === 0 ? (

        <div className="text-center text-gray-500 py-10">
          No users found
        </div>

      ) : (

        <div className="bg-white rounded-2xl shadow-md overflow-hidden">



          <table className="w-full">

            <thead>

              <tr className="bg-gray-50 text-gray-600 text-left">

                <th className="p-4 font-semibold">
                  Name
                </th>

                <th className="p-4 font-semibold">
                  Email
                </th>

                <th className="p-4 font-semibold">
                  Role
                </th>

                <th className="p-4 font-semibold">
                  Action
                </th>

              </tr>

            </thead>

            <tbody>

  {filteredUsers.length === 0 ? (

    <tr>
      <td
        colSpan={4}
        className="text-center py-6 text-gray-500"
      >
        No users found
      </td>
    </tr>

  ) : (

    filteredUsers.map((user) => (

      <tr
        key={user._id}
        className="border-t hover:bg-gray-50 transition"
      >

        <td className="p-4 font-medium">
          {user.name}
        </td>

        <td className="p-4 text-gray-600">
          {user.email}
        </td>
<td className="p-4">

  <span
    className={`px-3 py-1 rounded-full text-sm font-medium ${getRoleStyle(user.role)}`}
  >
    {user.role}
  </span>

</td>

        <td className="p-4">

  <button
  onClick={() => deleteUser(user._id, user.role)}
  className="flex items-center gap-2 bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600 transition"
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

    </div>
  )

}

export default UsersTable