import React from "react";
import type { Course } from "../../type/course";

interface Props {
  course: Course;
  onDelete: () => void;
  onEdit: () => void;
}

const CoursesCard: React.FC<Props> = ({
  course,
  onDelete,
  onEdit,
}) => {
  const getStatusColor = (status?: string) => {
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
    <div className="w-full md:w-87.5 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 overflow-hidden">
      {/* VIDEO */}
      <div className="w-full bg-black">
        {course.video ? (
          <video
            controls
            className="w-full h-44 object-cover"
          >
            <source
              src={`http://localhost:5000/${course.video}`}
              type="video/mp4"
            />
          </video>
        ) : (
          <div className="h-44 flex items-center justify-center text-gray-400">
            No Video Preview
          </div>
        )}
      </div>

      {/* CONTENT */}
      <div className="p-4">
        {/* TITLE */}
        <h2 className="text-lg font-bold text-gray-800 truncate">
          {course.title}
        </h2>

        {/* CATEGORY */}
        <p className="text-sm text-gray-500 mt-1">
          {course.category}
        </p>

        {/* INFO GRID */}
        <div className="grid grid-cols-2 gap-2 mt-3 text-sm text-gray-600">
          <p>
            <span className="font-medium">Duration:</span> {course.duration}
          </p>
          <p>
            <span className="font-medium">Price:</span> ₹{course.price}
          </p>
          {/* <p>
            <span className="font-medium">Rating:</span> {course.rating}
          </p> */}
          <p>
            <span className="font-medium">Teacher:</span> {course.teacherId?.name || "N/A"}
          </p>
        </div>

        {/* STATUS */}
        <div className="mt-3">
          <span
            className={`px-3 py-1 rounded-full text-xs font-semibold capitalize ${getStatusColor(
              course.status
            )}`}
          >
            {course.status || "pending"}
          </span>
        </div>

        {/* ACTIONS */}
        <div className="flex gap-2 mt-4">
          <button
            onClick={onEdit}
            className="flex-1 bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-lg text-sm transition"
          >
            Edit
          </button>

          <button
            onClick={onDelete}
            className="flex-1 bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg text-sm transition"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default CoursesCard;