import { useEffect, useState } from "react";

// TYPE

type Course = {
  _id: string;
  title: string;
  category: string;
  duration: string;
  rating: number;
  price: number;
  status: string;
  video: string;
  teacherId: {
    _id: string;
    name: string;
  };
};

const ManageCourses = () => {
  const [courses, setCourses] = useState<Course[]>([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("http://localhost:5000/api/admin/courses")
      .then((res) => res.json())
      .then((data) => {
        setCourses(data);
      });
  }, []);

  const updateStatus = async (id: string, action: string) => {
    const res = await fetch(
      `http://localhost:5000/api/admin/course/${action}/${id}`,
      { method: "PUT" }
    );

    const data = await res.json();
    console.log("STATUS UPDATED:", data);

    setCourses((prev) =>
      prev.map((c) =>
        c._id === id
          ? {
              ...c,
              status: action === "approve" ? "approved" : "rejected",
            }
          : c
      )
    );
  };

  const filteredCourses = courses.filter((course) =>
    course.title.toLowerCase().includes(search.toLowerCase())
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case "approved":
        return "bg-green-100 text-green-700";
      case "rejected":
        return "bg-red-100 text-red-700";
      default:
        return "bg-yellow-100 text-yellow-700";
    }
  };

  return (
    <div className="p-6 bg-gray-50 h-[calc(100vh-100px)]">
      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
        <h1 className="text-3xl font-bold text-gray-800">
          Manage Courses
        </h1>

        <input
          type="text"
          placeholder="Search courses..."
          value={search}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setSearch(e.target.value)
          }
          className="border px-3 py-2 rounded-lg w-full md:w-72 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* TABLE CONTAINER */}
      <div className="bg-white rounded-2xl shadow-lg overflow-x-auto h-[calc(100vh-200px)]">
        <table className="w-full text-sm">
          <thead className="bg-gray-100 text-gray-600">
            <tr>
              <th className="py-3 px-4 text-left">Course</th>
              <th className="px-4 text-left">Category</th>
              <th className="px-4 text-left">Teacher</th>
              <th className="px-4 text-left">Duration</th>
              <th className="px-4 text-left">Price</th>
              <th className="px-4 text-left">Status</th>
              <th className="px-4 text-center">Video</th>
              <th className="px-4 text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredCourses.length === 0 ? (
              <tr>
                <td
                  colSpan={8}
                  className="text-center py-6 text-gray-500"
                >
                  No courses found
                </td>
              </tr>
            ) : (
              filteredCourses.map((course) => (
                <tr
                  key={course._id}
                  className="border-b hover:bg-gray-50 transition"
                >
                  {/* TITLE */}
                  <td className="py-4 px-4 font-medium">
                    {course.title}
                  </td>

                  {/* CATEGORY */}
                  <td className="px-4">
                    {course.category}
                  </td>

                  {/* TEACHER */}
                  <td className="px-4">
                    {course.teacherId?.name || "N/A"}
                  </td>

                  {/* DURATION */}
                  <td className="px-4">
                    {course.duration}
                  </td>

                  {/* PRICE */}
                  <td className="px-4 font-medium">
                    ₹{course.price}
                  </td>

                  {/* STATUS */}
                  <td className="px-4">
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-semibold capitalize ${getStatusColor(
                        course.status
                      )}`}
                    >
                      {course.status}
                    </span>
                  </td>

                  {/* VIDEO */}
                  <td className="px-4 text-center py-5">
                    {course.video ? (
                      <video
                        width="140"
                        controls
                        className="rounded"
                      >
                        <source
                          src={`http://localhost:5000/${course.video}`}
                          type="video/mp4"
                        />
                      </video>
                    ) : (
                      <span className="text-gray-400">
                        No video
                      </span>
                    )}
                  </td>

                  {/* ACTIONS */}
                  <td className="px-4">
                    <div className="flex justify-center gap-2">
                      <button
                        onClick={() =>
                          updateStatus(course._id, "approve")
                        }
                        className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded-lg text-sm transition"
                      >
                        Approve
                      </button>

                      <button
                        onClick={() =>
                          updateStatus(course._id, "reject")
                        }
                        className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg text-sm transition"
                      >
                        Reject
                      </button>
                    </div>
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

export default ManageCourses;
