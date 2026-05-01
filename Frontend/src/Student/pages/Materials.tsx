import { useEffect, useState } from "react"
import axios from "axios"
import { useParams } from "react-router-dom"

interface Material {
  _id: string
  title: string
  description: string
  pdfUrl: string
}

interface MaterialResponse {
  success: boolean
  data: Material[]
  message?: string
}

const Materials = () => {
  const { courseId } = useParams()

  const [materials, setMaterials] = useState<Material[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchMaterials = async () => {
      setLoading(true)

      try {
        const token = localStorage.getItem("token")

        const url = courseId
          ? `http://localhost:5000/api/materials?courseId=${courseId}`
          : "http://localhost:5000/api/materials"

        const res = await axios.get<MaterialResponse | Material[]>(
          url,
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        )

        const payload = Array.isArray(res.data) ? res.data : (res.data?.data || [])
        setMaterials(payload)
      } catch (error) {
        console.log(error)
      } finally {
        setLoading(false)
      }
    }

    fetchMaterials()
  }, [courseId])

  const getMaterialLink = (pdfUrl: string) => {
    if (!pdfUrl) return "#"
    if (pdfUrl.startsWith("http://") || pdfUrl.startsWith("https://")) return pdfUrl

    const normalized = pdfUrl.replace(/\\/g, "/")
    const marker = "/uploads/"
    const idx = normalized.lastIndexOf(marker)
    const fileName =
      idx >= 0 ? normalized.slice(idx + marker.length) : normalized.split("/").pop()

    if (!fileName) return "#"
    return `http://localhost:5000/uploads/${encodeURIComponent(fileName)}`
  }

  const handleDownload = async (material: Material) => {
    try {
      const fileUrl = getMaterialLink(material.pdfUrl)
      const response = await axios.get(fileUrl, { responseType: "blob" })
      const blobUrl = window.URL.createObjectURL(new Blob([response.data]))
      const link = document.createElement("a")
      link.href = blobUrl
      const safeName = (material.title || "material").replace(/[^\w.-]+/g, "_")
      link.setAttribute("download", `${safeName}.pdf`)
      document.body.appendChild(link)
      link.click()
      link.remove()
      window.URL.revokeObjectURL(blobUrl)
    } catch (error) {
      console.log(error)
      alert("Download failed")
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6 space-y-6">
      <section className="rounded-2xl bg-linear-to-r from-sky-600 to-cyan-500 p-6 text-white shadow-md">
        <h1 className="text-2xl font-bold">Study Materials</h1>
        <p className="mt-2 text-sm text-white/90">
          Access your notes, handouts, and PDFs for this course in one place.
        </p>
      </section>

      {loading ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className="animate-pulse rounded-2xl border border-gray-200 bg-white p-5 shadow-sm"
            >
              <div className="h-5 w-1/2 rounded bg-gray-200" />
              <div className="mt-3 h-4 w-full rounded bg-gray-100" />
              <div className="mt-2 h-4 w-4/5 rounded bg-gray-100" />
              <div className="mt-4 h-9 w-36 rounded bg-gray-200" />
            </div>
          ))}
        </div>
      ) : materials.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-gray-300 bg-white p-10 text-center shadow-sm">
          <p className="text-lg font-semibold text-gray-800">No materials found</p>
          <p className="mt-2 text-sm text-gray-500">
            Your instructor has not uploaded materials for this course yet.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {materials.map((m) => (
            <div
              key={m._id}
              className="group rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="mb-4 inline-flex rounded-full bg-cyan-50 px-3 py-1 text-xs font-semibold text-cyan-700">
                PDF Material
              </div>

              <h3 className="text-lg font-semibold text-gray-900">{m.title}</h3>

              <p className="mt-2 text-sm text-gray-600">
                {m.description || "No description provided."}
              </p>

              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href={getMaterialLink(m.pdfUrl)}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-lg bg-sky-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-sky-700"
                >
                  View PDF
                </a>

                <button
                  type="button"
                  onClick={() => handleDownload(m)}
                  className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-emerald-700"
                >
                  Download
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Materials
