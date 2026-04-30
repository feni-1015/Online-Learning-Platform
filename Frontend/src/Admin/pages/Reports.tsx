import { useEffect, useState } from "react";
import axios from "axios";

/* ================= TYPES ================= */

type Report = {
  _id: string;
  title: string;
  type: string;
  createdAt: string;
  status: string;
};

const AdminReportsDashboard = () => {
  /* ================= STATES ================= */

  const [reports, setReports] = useState<Report[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  /* ================= FETCH REPORTS ================= */

  useEffect(() => {
    const fetchReports = async () => {
      try {
        const res = await axios.get(
          "http://localhost:5000/api/admin/reports"
        );

        console.log(res.data);

        // Ensure array safety
        setReports(Array.isArray(res.data) ? res.data : []);
      } catch (error) {
        console.error("Error fetching reports:", error);
        setReports([]);
      } finally {
        setLoading(false);
      }
    };

    fetchReports();
  }, []);

  /* ================= STATS ================= */

  const totalReports = reports.length;

  const pendingReports = reports.filter(
    (r) => r.status === "pending"
  ).length;

  const resolvedReports = reports.filter(
    (r) => r.status === "resolved"
  ).length;

  /* ================= FILTER ================= */

  const filteredReports = reports.filter((r) =>
    r.title.toLowerCase().includes(search.toLowerCase())
  );

  /* ================= STATUS COLOR ================= */

  const getStatusColor = (status: string) => {
    switch (status) {
      case "resolved":
        return "bg-green-100 text-green-700";

      case "rejected":
        return "bg-red-100 text-red-700";

      default:
        return "bg-yellow-100 text-yellow-700";
    }
  };

  /* ================= UI ================= */

  return (
    <div className="bg-gray-50 p-6">
      {/* HEADER */}

      <h1 className="text-3xl font-bold text-gray-800 mb-6">
        Admin Reports Dashboard
      </h1>

      {/* SEARCH */}

      <input
        type="text"
        placeholder="Search reports..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="mb-6 px-4 py-2 border rounded-lg w-full md:w-1/3"
      />

      {/* STATS CARDS */}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-2xl shadow p-6">
          <h2 className="text-gray-500 text-sm">
            Total Reports
          </h2>

          <p className="text-3xl font-bold mt-2">
            {totalReports}
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow p-6">
          <h2 className="text-gray-500 text-sm">
            Pending Reports
          </h2>

          <p className="text-3xl font-bold mt-2 text-yellow-600">
            {pendingReports}
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow p-6">
          <h2 className="text-gray-500 text-sm">
            Resolved Reports
          </h2>

          <p className="text-3xl font-bold mt-2 text-green-600">
            {resolvedReports}
          </p>
        </div>
      </div>

      {/* TABLE */}

      <div className="bg-white rounded-2xl shadow overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-100 text-gray-600">
            <tr>
              <th className="py-3 px-4 text-left">
                Report Title
              </th>

              <th className="px-4 text-left">
                Type
              </th>

              <th className="px-4 text-left">
                Date
              </th>

              <th className="px-4 text-left">
                Status
              </th>

              <th className="px-4 text-center">
                Action
              </th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td
                  colSpan={5}
                  className="text-center py-6"
                >
                  Loading reports...
                </td>
              </tr>
            ) : filteredReports.length === 0 ? (
              <tr>
                <td
                  colSpan={5}
                  className="text-center py-6 text-gray-500"
                >
                  No reports found
                </td>
              </tr>
            ) : (
              filteredReports.map((report) => (
                <tr
                  key={report._id}
                  className="border-b hover:bg-gray-50 transition"
                >
                  <td className="py-4 px-4 font-medium">
                    {report.title}
                  </td>

                  <td className="px-4">
                    {report.type}
                  </td>

                  <td className="px-4">
                    {new Date(
                      report.createdAt
                    ).toLocaleDateString()}
                  </td>

                  <td className="px-4">
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-semibold capitalize ${getStatusColor(
                        report.status
                      )}`}
                    >
                      {report.status}
                    </span>
                  </td>

                  <td className="px-4 text-center">
                    <button className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded-lg text-sm transition">
                      View
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminReportsDashboard;