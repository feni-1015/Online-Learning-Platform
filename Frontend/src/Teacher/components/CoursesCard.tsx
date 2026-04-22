type CourseProps = {
  category: string
  price?: number
  title: string
  teacher: string
  duration: string
  rating: number
  onDelete?: () => void
  onEdit?: () => void
}

const CoursesCard = ({
  category,
  price,
  title,
  teacher,
  duration,
  rating,
  onDelete,
  onEdit
}: CourseProps) => {
  return (
    <div className="bg-white rounded-2xl shadow-md p-5">

      <div className="flex justify-between">
        <span className="bg-purple-100 text-purple-600 px-3 py-1 text-xs rounded-full">
          {category}
        </span>

        <span className="text-green-600 font-semibold text-sm">
          ₹{price}
        </span>
      </div>

      <h2 className="text-lg font-bold mt-3">{title}</h2>

      <p className="text-sm text-gray-600">{teacher}</p>
      <p className="text-sm text-gray-600">{duration}</p>

      <p className="text-yellow-500 mt-2">
        ★ {rating}
      </p>

      <div className="flex gap-2 mt-4">

        <button
          onClick={onEdit}
          className="w-full bg-blue-600 text-white py-2 rounded-xl"
        >
          Edit
        </button>

        <button
          onClick={onDelete}
          className="w-full bg-red-500 text-white py-2 rounded-xl"
        >
          Delete
        </button>

      </div>

    </div>
  )
}

export default CoursesCard