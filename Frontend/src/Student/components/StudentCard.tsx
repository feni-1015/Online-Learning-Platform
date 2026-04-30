import { useEffect, useState } from "react"
import type { ReactNode } from "react"

interface Props {
  title: string
  value: number
  icon?: ReactNode
  duration?: number
}

const StudentCard = ({
  title,
  value,
  icon,
  duration = 1000
}: Props) => {

  const [count, setCount] = useState(0)

  useEffect(() => {
    let start = 0
    const increment = value / (duration / 16) // ~60fps

    const animate = () => {
      start += increment

      if (start < value) {
        setCount(Math.floor(start))
        requestAnimationFrame(animate)
      } else {
        setCount(value)
      }
    }

    animate()
  }, [value, duration])

  return (
    <div className="group relative bg-white border rounded-2xl p-5 w-full shadow-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-1 cursor-pointer">

      {/* hover glow */}
      <div className="absolute inset-0 rounded-2xl bg-linear-to-r from-indigo-500/0 via-indigo-500/0 to-indigo-500/0 group-hover:from-indigo-500/5 group-hover:via-purple-500/5 group-hover:to-pink-500/5 transition-all duration-500"></div>

      <div className="relative flex items-start justify-between">

        {/* TEXT */}
        <div>
          <h3 className="text-sm text-gray-500 font-medium">
            {title}
          </h3>

          {/* ANIMATED VALUE */}
          <p className="text-3xl font-semibold text-gray-900 mt-2 transition-all">
            {count}
          </p>

        </div>

        {/* ICON */}
        {icon && (
          <div className="p-3 rounded-xl bg-indigo-50 text-indigo-600 group-hover:bg-indigo-100 transition">
            {icon}
          </div>
        )}

      </div>

    </div>
  )
}

export default StudentCard