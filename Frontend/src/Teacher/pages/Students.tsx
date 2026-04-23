import { useEffect, useState } from "react";
import axios from "axios";

type Student = {
  _id: string;
  studentId: {
    name: string;
    email: string;
  };
  goal: string;
  experience: string;
  message: string;
};

const TeacherStudents = ({
  courseId,
}: {
  courseId: string;
}) => {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);

  // ✅ Correct modern pattern
  useEffect(() => {
    const fetchStudents = async () => {
      try {
        setLoading(true);

        const res = await axios.get(
          `http://localhost:5000/api/student/course-students/${courseId}`
        );

        setStudents(res.data);

      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    if (courseId) {
      fetchStudents();
    }

  }, [courseId]);

  return (
    <div className="p-5">

      <h2 className="text-xl font-bold mb-3">
        Enrolled Students
      </h2>

      {loading ? (
        <p>Loading students...</p>

      ) : students.length === 0 ? (
        <p>No students enrolled yet.</p>

      ) : (
        students.map((s) => (
          <div
            key={s._id}
            className="border p-3 mb-2 rounded bg-white shadow"
          >

            <p>
              <strong>Name:</strong>{" "}
              {s.studentId?.name}
            </p>

            <p>
              <strong>Email:</strong>{" "}
              {s.studentId?.email}
            </p>

            <p>
              <strong>Goal:</strong>{" "}
              {s.goal}
            </p>

            <p>
              <strong>Experience:</strong>{" "}
              {s.experience}
            </p>

            <p>
              <strong>Message:</strong>{" "}
              {s.message}
            </p>

          </div>
        ))
      )}

    </div>
  );
};

export default TeacherStudents;