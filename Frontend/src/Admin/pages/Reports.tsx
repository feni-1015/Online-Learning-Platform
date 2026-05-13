import { useEffect, useState } from "react"
import axios from "axios"

type Report = {
  _id: string
  title: string
  type: string
  createdAt: string
  status: string
}

const AdminReportsDashboard = () => {
  const [reports, setReports] = useState<Report[]>([])
  const [search, setSearch] = useState("")
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchReports = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/admin/reports")
        setReports(Array.isArray(res.data) ? res.data : [])
      } catch (error) {
        console.error("Error fetching reports:", error)
        setReports([])
      } finally {
        setLoading(false)
      }
    }

    fetchReports()
  }, [])

  const totalReports = reports.length
  const pendingReports = reports.filter((r) => r.status === "pending").length
  const resolvedReports = reports.filter((r) => r.status === "resolved").length

  const filteredReports = reports.filter((r) =>
    r.title.toLowerCase().includes(search.toLowerCase())
  )

  const getStatusColor = (status: string) => {
    switch (status) {
      case "resolved":
        return "bg-green-100 text-green-700"
      case "rejected":
        return "bg-red-100 text-red-700"
      default:
        return "bg-yellow-100 text-yellow-700"
    }
  }

  return (
    <section className="space-y-5">
      <h1 className="text-2xl font-bold text-gray-800 sm:text-3xl">Admin Reports Dashboard</h1>

      <input
        type="text"
        placeholder="Search reports..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="min-h-11 w-full rounded-lg border px-4 py-2 sm:max-w-sm"
      />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="text-sm text-gray-500">Total Reports</h2>
          <p className="mt-2 text-3xl font-bold">{totalReports}</p>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="text-sm text-gray-500">Pending Reports</h2>
          <p className="mt-2 text-3xl font-bold text-yellow-600">{pendingReports}</p>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="text-sm text-gray-500">Resolved Reports</h2>
          <p className="mt-2 text-3xl font-bold text-green-600">{resolvedReports}</p>
        </div>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white shadow-sm">
        <table className="min-w-190 w-full text-sm">
          <thead className="bg-gray-100 text-gray-600">
            <tr>
              <th className="px-4 py-3 text-left">Report Title</th>
              <th className="px-4 text-left">Type</th>
              <th className="px-4 text-left">Date</th>
              <th className="px-4 text-left">Status</th>
              <th className="px-4 text-center">Action</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan={5} className="py-6 text-center">Loading reports...</td>
              </tr>
            ) : filteredReports.length === 0 ? (
              <tr>
                <td colSpan={5} className="py-6 text-center text-gray-500">No reports found</td>
              </tr>
            ) : (
              filteredReports.map((report) => (
                <tr key={report._id} className="border-b transition hover:bg-gray-50">
                  <td className="px-4 py-4 font-medium">{report.title}</td>
                  <td className="px-4">{report.type}</td>
                  <td className="px-4">{new Date(report.createdAt).toLocaleDateString()}</td>
                  <td className="px-4">
                    <span className={`rounded-full px-2 py-1 text-xs font-semibold capitalize ${getStatusColor(report.status)}`}>
                      {report.status}
                    </span>
                  </td>
                  <td className="px-4 text-center">
                    <button className="rounded-lg bg-blue-500 px-3 py-1 text-sm text-white transition hover:bg-blue-600">View</button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  )
}

export default AdminReportsDashboard
