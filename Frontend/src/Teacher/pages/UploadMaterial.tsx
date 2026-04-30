import { useEffect, useState } from "react";
import axios, { AxiosError } from "axios";
import { FileText, BookOpen, Download, UploadCloud } from "lucide-react";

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

// interface MaterialResponse {
//   success: boolean;
//   data: Material[];
// }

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
        const materialsRes = await axios.get(
          "http://localhost:5000/api/materials",
          {
            headers: { Authorization: `Bearer ${token}` },
            
          }
        );

     

        // ✅ SAFE ACCESS
        setMaterials(materialsRes.data);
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
      const res = await axios.get(
        "http://localhost:5000/api/materials",
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      setMaterials(res.data || []);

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
    try {
      await axios.delete(`http://localhost:5000/api/materials/${id}`);

      setMaterials((prev) => prev.filter((m) => m._id !== id));
    } catch (error) {
      console.error(error);
    }
  };

  /* ---------------- FILE URL SAFE ---------------- */

  const getFileUrl = (pdfUrl?: string) => {
    if (!pdfUrl) return "#";
    const file = pdfUrl.split("uploads/").pop();
    return `http://localhost:5000/uploads/${file}`;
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
    <div className="min-h-screen bg-gray-50 p-6 flex justify-center">
      <div className="w-full max-w-4xl bg-white shadow-xl rounded-2xl p-6">

        <div className="flex items-center gap-2 mb-6">
          <BookOpen className="text-blue-600" />
          <h2 className="text-2xl font-semibold">Teacher Material Upload</h2>
        </div>

        {/* FORM */}
        <div className="grid gap-3">

          <input
            type="text"
            placeholder="Material Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="border p-3 rounded-lg"
          />

          <textarea
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="border p-3 rounded-lg"
          />

          <select
            value={courseId}
            onChange={(e) => setCourseId(e.target.value)}
            className="border p-3 rounded-lg"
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
            className={`border-2 border-dashed p-6 flex flex-col text-center justify-center rounded-xl ${
              dragActive ? "border-blue-500 bg-blue-50" : "border-gray-300"
            }`}
          >
            <UploadCloud className="mx-auto mb-2" />
            <p>Upload PDF here</p>

            <input
              type="file"
              accept="application/pdf"
              onChange={(e) => setPdf(e.target.files?.[0] || null)}
            />
          </div>

          <button
            onClick={handleUpload}
            disabled={loading}
            className="bg-blue-600 text-white p-3 rounded-lg"
          >
            {loading ? "Uploading..." : "Upload Material"}
          </button>
        </div>

        {/* LIST */}
        <div className="mt-10">
          <h3 className="text-lg font-semibold mb-4">Uploaded Materials</h3>

          <div className="grid gap-4">
            {(materials  ??  []).map((m) => (
              <div key={m._id} className="border p-4 rounded-xl">

                <h4 className="font-semibold">{m.title}</h4>
                <p className="text-sm text-gray-500">{m.courseId?.title}</p>
                <p className="text-sm">{m.description}</p>

                <div className="flex gap-3 mt-3">

                  <a
                    href={getFileUrl(m.pdfUrl)}
                    target="_blank"
                    rel="noreferrer"
                    className="bg-blue-600 text-white px-3 py-2 rounded-lg text-sm flex items-center gap-1"
                  >
                    <FileText size={16} /> View
                  </a>

                  <a
                    href={getFileUrl(m.pdfUrl)}
                    download
                    className="bg-green-600 text-white px-3 py-2 rounded-lg text-sm flex items-center gap-1"
                  >
                    <Download size={16} /> Download
                  </a>

                  <button
                    onClick={() => deleteMaterial(m._id)}
                    className="bg-red-600 text-white px-3 py-2 rounded-lg text-sm"
                  >
                    Delete
                  </button>

                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </div>
  );
};

export default UploadMaterial;