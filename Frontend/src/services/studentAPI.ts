import axios from "axios"

const BASE_URL = "http://localhost:5000/api/student"

export const getStudentDashboard = async (studentId: string) => {
  const token = localStorage.getItem("token")
// console.log("TOKEN:", token)
  const res = await axios.get(
    `${BASE_URL}/dashboard/${studentId}`,
    {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }
  )

  return res.data
}

export const getTeacherStudents = async (params: unknown) => {
  const res = await axios.get("http://localhost:5000/api/teacher/students", {
    params
  });
  return res.data;
};