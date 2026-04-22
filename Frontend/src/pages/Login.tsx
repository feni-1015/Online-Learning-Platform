import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"

const Login = () => {

  const navigate = useNavigate()

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault()

  if (!email || !password) {
    alert("Enter Email and Password")
    return
  }

  try {

    const response = await fetch(
      "http://localhost:5000/api/auth/login",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          email,
          password
        })
      }
    )

    const data = await response.json()

    if (!response.ok) {
      alert(data.message || "Login failed")
      return
    }

    //  SAVE TOKEN + USER (FIXED)
    localStorage.setItem("token", data.token)
    localStorage.setItem(
      "user",
      JSON.stringify(data.user)
    )

    alert("Login successful")

    //  ROLE BASED NAVIGATION
    const role = data.user.role

    if (role === "admin") {
      navigate("/admin")
    } 
    else if (role === "student") {
      navigate("/student")
    } 
    else if (role === "teacher") {
      navigate("/teacher")
    } 
    else {
      alert("Unknown role")
    }

  } catch (error) {
    console.log(error)
    alert("Server error")
  }
}

  return (
    <div className="flex justify-center items-center flex-col h-screen w-full bg-blue-100">
      <div className="p-5 rounded-lg bg-blue-200 w-3/4 h-1/2 shadow-2xl flex flex-col justify-around lg:w-1/3">

        <h2 className="text-2xl font-bold text-center lg:mt-5">
          Login
        </h2>

        <form
          className="p-5 flex flex-col h-3/4 lg:h-1/2 justify-between"
          onSubmit={handleSubmit}
        >

          <label className="text-[18px]" htmlFor="email">
            Email
          </label>

          <input
            className="w-full border rounded-2xl outline-0 pl-2 focus:border-2 focus:rounded-xl"
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <label className="mt-2 text-[18px]" htmlFor="password">
            Password
          </label>

          <input
            className="w-full border rounded-2xl outline-0 pl-2 focus:border-2 focus:rounded-xl"
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <div className="flex justify-center lg:mt-5">
            <button
              type="submit"
              className="mt-5 border rounded-full bg-blue-400 py-1 px-5 cursor-pointer active:scale-95"
            >
              Login
            </button>
          </div>

        </form>

        <p className="text-center lg:mt-10">
          Don't have an account?
          <Link to="/" className="text-blue-500 ml-1">
            Sign Up
          </Link>
        </p>

      </div>
    </div>
  )
}

export default Login