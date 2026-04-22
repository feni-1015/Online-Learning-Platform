import { useEffect, useState } from "react"
import axios from "axios"

interface User {
  _id: string
  name: string
  email: string
  role: string
}

const Users = () => {

  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(true)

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

    //  Prevent admin delete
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

    // update UI
    setUsers(prev =>
      prev.filter(user => user._id !== id)
    )

  } catch (error) {
    console.log(error)
  }

}
  return (
    <div className="p-6">

      <h1 className="text-2xl font-bold mb-5">
        Manage Users
      </h1>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <table className="w-full border">

          <thead>
            <tr className="bg-gray-200">
              <th className="p-2 border">Name</th>
              <th className="p-2 border">Email</th>
              <th className="p-2 border">Role</th>
              <th className="p-2 border">Action</th>
            </tr>
          </thead>

          <tbody>

            {users.map((user) => (

              <tr key={user._id}>

                <td className="p-2 border">
                  {user.name}
                </td>

                <td className="p-2 border">
                  {user.email}
                </td>

                <td className="p-2 border">
                  {user.role}
                </td>

                <td className="p-2 border">

                  <button
                    onClick={() => deleteUser(user._id, user.role)}
                    className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                  >
                    Delete
                  </button>

                </td>

              </tr>

            ))}

          </tbody>

        </table>
      )}

    </div>
  )

}

export default Users