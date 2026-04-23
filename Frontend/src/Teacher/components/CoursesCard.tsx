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
  return (
    <div className="bg-white shadow-md p-4 rounded-lg">

      {/* Title */}
      <h2 className="text-xl font-bold">
        {course.title}
      </h2>
       {/* Video */}
      {course.video && (
        <video
          width="250"
          controls
          className="mt-2"
        >
          <source
            src={`http://localhost:5000/${course.video}`}
            type="video/mp4"
          />
        </video>
      )}


      {/* Category */}
      <p className="text-gray-600">
        {course.category}
      </p>

      {/* Duration + Price */}
      <p>Duration: {course.duration}</p>
      <p>Price: ₹{course.price}</p>

      {/* Rating */}
      <p>Rating: {course.rating}</p>

      {/* Status */}
      <p className="font-semibold">
        Status: {course.status || "pending"}
      </p>

      {/* Teacher */}
      <p>
        Teacher: {course.teacherId?.name || "N/A"}
      </p>

     
      {/* Buttons */}
      <div className="flex gap-2 mt-3">

        <button
          onClick={onEdit}
          className="bg-blue-500 text-white px-3 py-1 rounded"
        >
          Edit
        </button>

        <button
          onClick={onDelete}
          className="bg-red-500 text-white px-3 py-1 rounded"
        >
          Delete
        </button>

      </div>

    </div>
  );
};

export default CoursesCard;