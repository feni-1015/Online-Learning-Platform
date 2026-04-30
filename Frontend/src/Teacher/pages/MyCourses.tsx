import { useEffect, useState } from "react";
import CoursesCard from "../components/CoursesCard";
import type { Course } from "../../type/course";
import axios from "axios";

const MyCourses = () => {
  const [courses, setCourses] = useState<Course[]>([]);
  const [editIndex, setEditIndex] = useState<number | null>(null);
  const [editData, setEditData] = useState<Course | null>(null);

  // GET COURSES
  // const fetchCourses = async () => {
  //   try {
  //     const token = localStorage.getItem("token");

  //     const res = await axios.get(
  //       "http://localhost:5000/api/teacher/courses",
  //       {
  //         headers: {
  //           Authorization: `Bearer ${token}`,
  //         },
  //       }
  //     );

  //     setCourses(res.data);
  //   } catch (error) {
  //     console.log(error);
  //   }
  // };

  // DELETE COURSE
  const handleDelete = async (id: string) => {
    try {
      const token = localStorage.getItem("token");

      await axios.delete(
        `http://localhost:5000/api/teacher/course/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      // instantly update UI
      setCourses((prev) => prev.filter((c) => c._id !== id));
    } catch (error) {
      console.log(error);
    }
  };

  // EDIT COURSE
  const handleEdit = (course: Course) => {
    const index = courses.findIndex((c) => c._id === course._id);

    if (index !== -1) {
      setEditIndex(index);
      setEditData(course);
    }
  };

  // UPDATE COURSE (frontend only for now)
  const handleUpdate = () => {
    if (editIndex === null || !editData) return;

    const updated = [...courses];
    updated[editIndex] = editData;

    setCourses(updated);

    setEditIndex(null);
    setEditData(null);
  };

  // LOAD COURSES ON PAGE LOAD
useEffect(() => {
  const loadCourses = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get(
        "http://localhost:5000/api/teacher/courses",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setCourses(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  loadCourses();
}, []);

  return (
    <div
      id="teacherCourse"
      className="p-5 overflow-scroll h-[calc(100vh-78px)]"
    >
      <h1 className="text-2xl font-bold mb-5">My Courses</h1>

      {/* EDIT MODAL */}
      {editData && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center">
          <div className="bg-white p-6 rounded-xl w-96">
            <h2 className="text-xl font-bold mb-4">Edit Course</h2>

            <input
              className="border p-2 w-full mb-2"
              value={editData.title}
              onChange={(e) =>
                setEditData({
                  ...editData,
                  title: e.target.value,
                })
              }
            />

            <input
              className="border p-2 w-full mb-2"
              value={editData.category}
              onChange={(e) =>
                setEditData({
                  ...editData,
                  category: e.target.value,
                })
              }
            />

            <input
              className="border p-2 w-full mb-2"
              value={editData.duration}
              onChange={(e) =>
                setEditData({
                  ...editData,
                  duration: e.target.value,
                })
              }
            />

            <div className="flex gap-2 mt-3">
              <button
                onClick={handleUpdate}
                className="bg-green-500 text-white w-full py-2 rounded"
              >
                Update
              </button>

              <button
                onClick={() => {
                  setEditData(null);
                  setEditIndex(null);
                }}
                className="bg-gray-400 text-white w-full py-2 rounded"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* COURSE GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-50 lg:gap-5">
        {courses.map((course) => (
          <CoursesCard
            key={course._id}
            course={course}
            onDelete={() => handleDelete(course._id)}
            onEdit={() => handleEdit(course)}
          />
        ))}
      </div>
    </div>
  );
};

export default MyCourses;