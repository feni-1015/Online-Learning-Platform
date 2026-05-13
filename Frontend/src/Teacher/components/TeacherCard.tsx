import type { ReactNode } from "react"

interface Props {
  title: string
  value: number | string
  icon?: ReactNode
  trend?: string
}

const TeacherCard = ({ title, value, icon, trend }: Props) => {
  return (
    <div className="group bg-white rounded-2xl p-5 border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1">

      <div className="flex justify-between items-start">

        <div>
          <p className="text-sm text-gray-500 font-medium">
            {title}
          </p>

          <h2 className="text-3xl font-bold text-gray-800 mt-2">
            {value}
          </h2>

          {trend && (
            <p className="text-xs text-green-600 mt-2 font-medium">
              {trend}
            </p>
          )}
        </div>

        {icon && (
          <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl group-hover:scale-110 transition">
            {icon}
          </div>
        )}

      </div>

      <div className="mt-4 h-1 w-12 bg-linear-to-r from-indigo-500 to-purple-500 rounded-full"></div>

    </div>
  )
}

export default TeacherCard
