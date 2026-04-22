interface Props {
  title: string
  value: number
}

const TeacherCard = ({ title, value }: Props) => {
  return (
     <div className="bg-white shadow-md rounded-xl p-5 w-full">
      <h3 className="text-gray-500">
        {title}
      </h3>

      <p className="text-3xl font-medium text-blue-950 mt-2">
        {value}
      </p>
    </div>
    
  )
}

export default TeacherCard