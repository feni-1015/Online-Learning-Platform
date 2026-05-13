import { useEffect, useState } from "react";
import axios, { AxiosError } from "axios";
import { FileText, BookOpen, Download, UploadCloud, Trash2, FolderOpen } from "lucide-react";

/* ---------------- TYPES ---------------- */

interface Course {
  _id: string;
  title: string;
}

interface Material {
  _id: string;
  title: string;
  description: string;
  pdfUrl: string;
  courseId?: {
    title: string;
  };
}

interface ApiError {
  message: string;
}

interface MaterialResponse {
  success: boolean;
  data: Material[];
  message?: string;
}

/* ---------------- COMPONENT ---------------- */

const UploadMaterial = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [pdf, setPdf] = useState<File | null>(null);

  const [courses, setCourses] = useState<Course[]>([]);
  const [courseId, setCourseId] = useState("");
  const [materials, setMaterials] = useState<Material[]>([]);

  const [loading, setLoading] = useState(false);

  // ✅ FIX: dragActive kept ONLY if used
  const [dragActive, setDragActive] = useState(false);

  /* ---------------- FETCH DATA ---------------- */

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("token");

        const coursesRes = await axios.get<Course[]>(
          "http://localhost:5000/api/courses",
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
   setCourses(coursesRes.data);
        const materialsRes = await axios.get<MaterialResponse>(
          "http://localhost:5000/api/materials",
          {
            headers: { Authorization: `Bearer ${token}` },
            
          }
        );

     

        // ✅ SAFE ACCESS
        setMaterials(materialsRes.data?.data || []);
      } catch (err) {
        console.log(err);
        setMaterials([]); // prevent crash
      }
    };

    fetchData();
  }, []);

  /* ---------------- UPLOAD ---------------- */

  const handleUpload = async () => {
    if (!title || !description || !pdf || !courseId) {
      alert("Please fill all fields");
      return;
    }

    try {
      setLoading(true);

      const formData = new FormData();
      formData.append("title", title);
      formData.append("description", description);
      formData.append("courseId", courseId);
      formData.append("pdf", pdf);

      const token = localStorage.getItem("token");

      await axios.post(
        "http://localhost:5000/api/materials/upload",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      // refresh
      const res = await axios.get<MaterialResponse>(
        "http://localhost:5000/api/materials",
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      setMaterials(res.data?.data || []);

      setTitle("");
      setDescription("");
      setPdf(null);
      setCourseId("");
    } catch (error) {
      const err = error as AxiosError<ApiError>;
      alert(err.response?.data?.message || "Upload failed");
    } finally {
      setLoading(false);
    }
  };

  /* ---------------- DELETE ---------------- */

  const deleteMaterial = async (id: string) => {
    const token = localStorage.getItem("token");
    const previous = materials;
    setMaterials((prev) => prev.filter((m) => m._id !== id));

    try {
      const res = await axios.delete(
        `http://localhost:5000/api/materials/${id}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      console.log("Delete material response:", res.data);
    } catch (error) {
      console.error("Delete failed:", error);
      setMaterials(previous);
      const err = error as AxiosError<ApiError>;
      alert(err.response?.data?.message || "Delete failed");
    }
  };

  /* ---------------- FILE URL SAFE ---------------- */

  const getFileUrl = (pdfUrl?: string) => {
    if (!pdfUrl) return "#";
    if (pdfUrl.startsWith("http://") || pdfUrl.startsWith("https://")) {
      return pdfUrl;
    }

    const normalized = pdfUrl.replace(/\\/g, "/");
    const marker = "/uploads/";
    const idx = normalized.lastIndexOf(marker);
    const fileName =
      idx >= 0 ? normalized.slice(idx + marker.length) : normalized.split("/").pop();

    if (!fileName) return "#";
    return `http://localhost:5000/uploads/${encodeURIComponent(fileName)}`;
  };

  const handleDownload = async (material: Material) => {
    try {
      const fileUrl = getFileUrl(material.pdfUrl);
      const response = await axios.get(fileUrl, { responseType: "blob" });
      const blobUrl = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");
      link.href = blobUrl;
      const safeName = (material.title || "material").replace(/[^\w.-]+/g, "_");
      link.setAttribute("download", `${safeName}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(blobUrl);
    } catch (error) {
      console.error("Download failed:", error);
      alert("Download failed");
    }
  };

  /* ---------------- DRAG DROP ---------------- */

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragActive(false);

    const file = e.dataTransfer.files?.[0];
    if (file) setPdf(file);
  };

  /* ---------------- UI ---------------- */

  return (
    <div className="flex justify-center">
      <div className="w-full max-w-4xl rounded-2xl border border-gray-200 bg-white p-3 shadow-xl sm:p-6">

        <div className="mb-6 flex items-center gap-2">
          <BookOpen className="text-blue-600" />
          <h2 className="text-xl font-semibold sm:text-2xl">Teacher Material Upload</h2>
        </div>

        {/* FORM */}
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">

          <input
            type="text"
            placeholder="Material Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="min-h-11 w-full rounded-lg border p-3 md:col-span-1"
          />

          <textarea
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="min-h-28 w-full rounded-lg border p-3 md:col-span-1"
          />

          <select
            value={courseId}
            onChange={(e) => setCourseId(e.target.value)}
            className="min-h-11 w-full rounded-lg border p-3 md:col-span-2"
          >
            <option value="">Select Course</option>
            {courses.map((c) => (
              <option key={c._id} value={c._id}>
                {c.title}
              </option>
            ))}
          </select>

          {/* DRAG DROP */}
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setDragActive(true);
            }}
            onDragLeave={() => setDragActive(false)}
            onDrop={handleDrop}
            className={`flex flex-col justify-center rounded-xl border-2 border-dashed p-4 text-center sm:p-6 md:col-span-2 ${
              dragActive ? "border-blue-500 bg-blue-50" : "border-gray-300"
            }`}
          >
            <UploadCloud className="mx-auto mb-2" />
            <p className="text-sm text-gray-600">Upload PDF here</p>

            <input
              type="file"
              accept="application/pdf"
              onChange={(e) => setPdf(e.target.files?.[0] || null)}
              className="mt-2 w-full text-sm file:mr-3 file:rounded-md file:border-0 file:bg-slate-100 file:px-3 file:py-2 file:text-slate-700"
            />
          </div>

          <button
            onClick={handleUpload}
            disabled={loading}
            className="min-h-11 w-full rounded-lg bg-blue-600 p-3 text-white transition hover:bg-blue-700 disabled:opacity-70 md:col-span-2"
          >
            {loading ? "Uploading..." : "Upload Material"}
          </button>
        </div>

        {/* LIST */}
        <div className="mt-10">
          <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <h3 className="text-lg font-semibold">Uploaded Materials</h3>
            <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
              {(materials ?? []).length} items
            </span>
          </div>

          {(materials ?? []).length === 0 ? (
            <div className="rounded-2xl border border-dashed border-gray-300 bg-gray-50 p-10 text-center">
              <FolderOpen className="mx-auto mb-3 text-gray-400" size={28} />
              <p className="text-sm font-medium text-gray-700">No materials uploaded yet</p>
              <p className="mt-1 text-xs text-gray-500">
                Uploaded files will appear here for quick access and management.
              </p>
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {(materials ?? []).map((m) => (
                <div
                  key={m._id}
                  className="group rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-700">
                    <FileText size={14} />
                    PDF Material
                  </div>

                  <h4 className="line-clamp-1 text-base font-semibold text-gray-900">{m.title}</h4>
                  <p className="mt-1 text-xs font-medium text-gray-500">
                    {m.courseId?.title || "Unassigned Course"}
                  </p>
                  <p className="mt-3 line-clamp-2 text-sm text-gray-600">
                    {m.description || "No description provided."}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    <a
                      href={getFileUrl(m.pdfUrl)}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg bg-blue-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-blue-700"
                    >
                      <FileText size={14} /> View
                    </a>

                    <button
                      type="button"
                      onClick={() => handleDownload(m)}
                      className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-emerald-700"
                    >
                      <Download size={14} /> Download
                    </button>

                    <button
                      onClick={() => deleteMaterial(m._id)}
                      className="inline-flex items-center gap-1 rounded-lg bg-red-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-red-700"
                    >
                      <Trash2 size={14} /> Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default UploadMaterial;
