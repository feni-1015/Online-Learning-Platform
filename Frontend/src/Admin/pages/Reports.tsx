
export default function AdminReports() {
  return (
    <div className="flex h-[calc(100vh-100px)] bg-gray-100">

      {/* Main Content */}
      <div className="flex-1 p-6 overflow-auto">

        {/* Top Header */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">Reports Dashboard</h1>

          <div className="flex gap-3">
            <input
              type="date"
              className="border p-2 rounded"
            />
            <button className="bg-blue-600 text-white px-4 py-2 rounded">
              Export
            </button>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-4 gap-4 mb-6">

          <div className="bg-white p-4 rounded shadow">
            <h3>Total Users</h3>
            <p className="text-2xl font-bold">2,568</p>
          </div>

          <div className="bg-white p-4 rounded shadow">
            <h3>Students</h3>
            <p className="text-2xl font-bold">2,153</p>
          </div>

          <div className="bg-white p-4 rounded shadow">
            <h3>Total Courses</h3>
            <p className="text-2xl font-bold">324</p>
          </div>

          <div className="bg-white p-4 rounded shadow">
            <h3>Total Revenue</h3>
            <p className="text-2xl font-bold">₹1,45,230</p>
          </div>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-3 gap-4 mb-6">

          <div className="bg-white p-4 rounded shadow h-64">
            <h3 className="font-bold mb-2">Enrollments Over Time</h3>
            <div className="bg-gray-200 h-full flex items-center justify-center">
              Chart Area
            </div>
          </div>

          <div className="bg-white p-4 rounded shadow h-64">
            <h3 className="font-bold mb-2">Revenue Growth</h3>
            <div className="bg-gray-200 h-full flex items-center justify-center">
              Chart Area
            </div>
          </div>

          <div className="bg-white p-4 rounded shadow h-64">
            <h3 className="font-bold mb-2">User Distribution</h3>
            <div className="bg-gray-200 h-full flex items-center justify-center">
              Pie Chart
            </div>
          </div>
        </div>

        {/* Tables Section */}
        <div className="grid grid-cols-2 gap-4 text-center">

          {/* Payments Table */}
          <div className="bg-white p-4 rounded shadow">
            <h3 className="font-bold mb-3">Recent Payments</h3>

            <table className="w-full text-sm">
              <thead>
                <tr className="border-b">
                  <th>User</th>
                  <th>Course</th>
                  <th>Amount</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td>John</td>
                  <td>React</td>
                  <td>₹999</td>
                  <td className="text-green-600">Success</td>
                </tr>
                <tr className="border-b">
                  <td>Priya</td>
                  <td>Node</td>
                  <td>₹799</td>
                  <td className="text-green-600">Success</td>
                </tr>
                <tr>
                  <td>Ravi</td>
                  <td>Python</td>
                  <td>₹599</td>
                  <td className="text-red-600">Failed</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Course Performance */}
          <div className="bg-white p-4 rounded shadow">
            <h3 className="font-bold mb-3">Top Courses</h3>

            <ul className="space-y-2">
              <li className="flex justify-between">
                <span>Full Stack Dev</span>
                <span>784 enrollments</span>
              </li>
              <li className="flex justify-between">
                <span>Python</span>
                <span>612 enrollments</span>
              </li>
              <li className="flex justify-between">
                <span>Android Dev</span>
                <span>512 enrollments</span>
              </li>
            </ul>
          </div>

        </div>

      </div>
    </div>
  );
}