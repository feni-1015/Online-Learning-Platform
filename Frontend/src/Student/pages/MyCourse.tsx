import { useEffect, useState } from "react";
import axios from "axios";

type Course = {
  _id: string;
  title: string;
  category: string;
  duration: string;
  video?: string;
  status?: string;
  teacherId?: {
    name: string;
  };
};

const StudentCourses = () => {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [enrolledCourses, setEnrolledCourses] = useState<string[]>([]);

  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [form, setForm] = useState(false);

  const [formData, setFormData] = useState({
    goal: "",
    experience: "",
    message: "",
  });

  // FETCH COURSES + CHECK ENROLLMENT
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        const user = JSON.parse(
          localStorage.getItem("user") || "{}"
        );

        // GET COURSES
        const res = await axios.get(
          "http://localhost:5000/api/teacher/courses"
        );

        const approved = res.data.filter(
          (course: Course) =>
            course.status === "approved"
        );

        // CHECK ENROLLMENT
        const enrolledList: string[] = [];

        for (const course of approved) {
          const check = await axios.get(
            `http://localhost:5000/api/student/is-enrolled/${user._id}/${course._id}`
          );

          if (check.data.enrolled) {
            enrolledList.push(course._id);
          }
        }

        setCourses(approved);
        setEnrolledCourses(enrolledList);

      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // OPEN FORM
  const handleEnrollClick = (course: Course) => {
    setSelectedCourse(course);
    setForm(true);
  };

  // CLOSE FORM
  const closeForm = () => {
    setForm(false);
    setSelectedCourse(null);

    setFormData({
      goal: "",
      experience: "",
      message: "",
    });
  };

  // HANDLE INPUT
  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // ENROLL COURSE
  const handleEnroll = async () => {
    const user = JSON.parse(
      localStorage.getItem("user") || "{}"
    );

    try {
      await axios.post(
        "http://localhost:5000/api/student/enroll",
        {
          studentId: user._id,
          courseId: selectedCourse?._id,
          goal: formData.goal,
          experience: formData.experience,
          message: formData.message,
        }
      );

      setEnrolledCourses((prev) => [
        ...prev,
        selectedCourse!._id,
      ]);

      closeForm();

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="p-6">

      <h1 className="text-2xl font-bold mb-6">
        Available Courses
      </h1>

      {/* ENROLL FORM MODAL */}

      {form && selectedCourse && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center">

          <div className="bg-white p-6 rounded-xl w-96">

            <h2 className="text-xl font-bold mb-3">
              Enroll in {selectedCourse.title}
            </h2>

            <input
              type="text"
              name="goal"
              placeholder="Your learning goal"
              value={formData.goal}
              onChange={handleChange}
              className="border w-full p-2 mb-2 rounded"
            />

            <input
              type="text"
              name="experience"
              placeholder="Your experience"
              value={formData.experience}
              onChange={handleChange}
              className="border w-full p-2 mb-2 rounded"
            />

            <textarea
              name="message"
              placeholder="Message to teacher"
              value={formData.message}
              onChange={handleChange}
              className="border w-full p-2 mb-3 rounded"
            />

            <button
              onClick={handleEnroll}
              className="bg-green-500 text-white w-full py-2 rounded"
            >
              Submit Enrollment
            </button>

            <button
              onClick={closeForm}
              className="bg-gray-400 text-white w-full py-2 mt-2 rounded"
            >
              Cancel
            </button>

          </div>

        </div>
      )}

      {/* COURSES */}

      {loading ? (
        <p>Loading courses...</p>
      ) : courses.length === 0 ? (
        <p>No courses available yet.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">

          {courses.map((course) => (
            <div
              key={course._id}
              className="border rounded-xl p-4 shadow-md bg-white"
            >

              {/* VIDEO */}

              {enrolledCourses.includes(course._id) ? (
                <video controls className="w-full h-40">
                  <source
                    src={`http://localhost:5000/${course.video}`}
                    type="video/mp4"
                  />
                </video>
              ) : (
                <div className="h-40 flex items-center justify-center bg-gray-200">
                  Enroll to watch video
                </div>
              )}

              <h2 className="text-xl font-semibold mt-3">
                {course.title}
              </h2>

              <p>
                Category: {course.category}
              </p>

              <p>
                Teacher: {course.teacherId?.name}
              </p>

              <p>
                Duration: {course.duration}
              </p>

              {enrolledCourses.includes(course._id) ? (
                <button className="bg-green-500 text-white w-full py-2 rounded">
                  Enrolled
                </button>
              ) : (
                <button
                  onClick={() =>
                    handleEnrollClick(course)
                  }
                  className="bg-blue-500 text-white w-full py-2 rounded"
                >
                  Enroll Now
                </button>
              )}

            </div>
          ))}

        </div>
      )}
    </div>
  );
};

export default StudentCourses;