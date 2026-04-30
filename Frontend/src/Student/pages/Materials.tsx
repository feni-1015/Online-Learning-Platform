import { useEffect, useState } from "react"
import axios from "axios"
import { useParams } from "react-router-dom"

interface Material {
  _id: string
  title: string
  description: string
  pdfUrl: string
}

const Materials = () => {
  const { courseId } = useParams()
  // const navigate = useNavigate()

  const [materials, setMaterials] = useState<Material[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    

    const fetchMaterials = async () => {
    setLoading(true)
     
    try {
    
        const token = localStorage.getItem("token")

        const res = await axios.get(
          `http://localhost:5000/api/materials?courseId=${courseId}`,
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        )

        setMaterials(res.data)

      } catch (error) {
        console.log(error)
      } finally {
        setLoading(false)
      }
    }

    fetchMaterials()
  }, [courseId])


  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold mb-6">
        📚 Study Materials
      </h2>

      {loading ? (
        <p>Loading...</p>
      ) : materials.length === 0 ? (
        <p>No materials found</p>
      ) : (
        <div className="space-y-4">
          {materials.map((m) => (
            <div
              key={m._id}
              className="border rounded-xl p-4 bg-white shadow-sm"
            >
              <h3 className="text-lg font-semibold">{m.title}</h3>

              <p className="text-gray-500 text-sm mt-1">
                {m.description}
              </p>

              <div className="mt-3 flex gap-4">
                <a
                  href={`
                    http://localhost:5000/uploads/${m.pdfUrl.split("uploads/").pop()}
                  `}
                  target="_blank"
                  className="text-blue-600 font-medium"
                >
                  📄 View PDF
                </a>

                <a
                  href={`
                    http://localhost:5000/uploads/${m.pdfUrl.split("uploads/").pop()}
                  `}
                  download
                  className="text-green-600 font-medium"
                >
                  ⬇ Download
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Materials