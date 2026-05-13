import React from "react"
import type { Course } from "../../type/course"

interface Props {
  course: Course
  onDelete: () => void
  onEdit: () => void
}

const CoursesCard: React.FC<Props> = ({ course, onDelete, onEdit }) => {
  const getStatusColor = (status?: string) => {
    switch (status) {
      case "approved":
        return "bg-green-100 text-green-700"
      case "rejected":
        return "bg-red-100 text-red-700"
      default:
        return "bg-yellow-100 text-yellow-700"
    }
  }

  return (
    <article className="flex h-full w-full flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="w-full bg-black">
        {course.video ? (
          <video controls className="h-44 w-full object-cover sm:h-48">
            <source src={`http://localhost:5000/${course.video}`} type="video/mp4" />
          </video>
        ) : (
          <div className="flex h-44 items-center justify-center text-gray-400 sm:h-48">No Video Preview</div>
        )}
      </div>

      <div className="flex grow flex-col p-4">
        <h2 className="truncate text-lg font-bold text-gray-800">{course.title}</h2>
        <p className="mt-1 text-sm text-gray-500">{course.category}</p>

        <div className="mt-3 grid grid-cols-2 gap-2 text-sm text-gray-600">
          <p><span className="font-medium">Duration:</span> {course.duration}</p>
          <p><span className="font-medium">Price:</span> Rs {course.price}</p>
          <p className="col-span-2"><span className="font-medium">Teacher:</span> {course.teacherId?.name || "N/A"}</p>
        </div>

        <div className="mt-3">
          <span className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${getStatusColor(course.status)}`}>
            {course.status || "pending"}
          </span>
        </div>

        <div className="mt-4 flex gap-2">
          <button onClick={onEdit} className="min-h-10 flex-1 rounded-lg bg-blue-500 py-2 text-sm text-white transition hover:bg-blue-600">Edit</button>
          <button onClick={onDelete} className="min-h-10 flex-1 rounded-lg bg-red-500 py-2 text-sm text-white transition hover:bg-red-600">Delete</button>
        </div>
      </div>
    </article>
  )
}

export default CoursesCard
