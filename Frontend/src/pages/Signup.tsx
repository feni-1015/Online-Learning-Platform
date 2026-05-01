import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"

const Signup = () => {
  const navigate = useNavigate()

  const [role, setRole] = useState("")
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (!name || !role || !email || !password) {
      alert("Please fill all fields")
      return
    }
    try {
      //  CALL BACKEND SIGNUP API
      const response = await fetch(
        "http://localhost:5000/api/auth/signup",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            name,
            email,
            password,
            role
          })
        }
      )

      const data = await response.json()

      if (!response.ok) {
        alert(data.message || "Signup failed")
        return
      }

      alert("Signup successful ")

      // OPTIONAL: store user
      localStorage.setItem("registeredUser", JSON.stringify(data.user))

      //  redirect to login page
      navigate("/login", { replace: true })
    } catch (error) {
      console.log(error)
      alert("Server error")
    }
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-linear-to-br from-[#f0fdfa] via-[#cffafe] to-[#bfdbfe] px-4 py-10">
      <div className="pointer-events-none absolute -top-32 -right-20 h-72 w-72 animate-pulse rounded-full bg-cyan-300/35 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-20 h-80 w-80 animate-pulse rounded-full bg-teal-400/30 blur-3xl" />
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-64 w-64 -translate-x-1/2 rounded-full bg-sky-200/40 blur-3xl" />

      <div className="mx-auto flex min-h-[calc(100vh-5rem)] w-full max-w-4xl items-center justify-center">
        <div className="grid h-auto w-full overflow-hidden rounded-[28px] border border-white/55 bg-white/80 shadow-[0_35px_90px_-35px_rgba(8,65,73,0.58)] backdrop-blur-xl sm:min-h-155 lg:h-155 lg:grid-cols-2">
          <div className="p-6 sm:p-10">
            <h2 className="text-3xl font-black tracking-tight text-slate-800 sm:text-4xl">
              Sign up
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Fill your details to create a new account.
            </p>

            <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
              <div>
                <label className="mb-1.5 block text-sm font-semibold text-slate-700" htmlFor="role">
                  Role
                </label>
                <select
                  className="h-11 w-full rounded-xl border border-slate-300 bg-white px-3 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-200"
                  name="role"
                  id="role"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                >
                  <option value="">Select Role</option>
                  <option value="admin">Admin</option>
                  <option value="student">Student</option>
                  <option value="teacher">Teacher</option>
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-semibold text-slate-700" htmlFor="name">
                  Full Name
                </label>
                <input
                  className="h-11 w-full rounded-xl border border-slate-300 bg-white px-3 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-200"
                  type="text"
                  id="name"
                  name="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-semibold text-slate-700" htmlFor="email">
                  Email
                </label>
                <input
                  className="h-11 w-full rounded-xl border border-slate-300 bg-white px-3 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-200"
                  type="email"
                  id="email"
                  name="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label className="block text-sm font-semibold text-slate-700" htmlFor="pass">
                    Password
                  </label>
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="text-xs font-semibold text-cyan-700 hover:text-cyan-900"
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
                <input
                  className="h-11 w-full rounded-xl border border-slate-300 bg-white px-3 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-200"
                  type={showPassword ? "text" : "password"}
                  id="pass"
                  name="pass"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>

              <button
                type="submit"
                className="mt-2 h-11 w-full rounded-xl bg-linear-to-r from-cyan-600 to-sky-600 font-semibold text-white shadow-lg shadow-cyan-300/40 transition hover:from-cyan-700 hover:to-sky-700 active:scale-[0.99]"
              >
                Signup
              </button>
            </form>

            <div className="mt-6 text-center text-sm text-slate-600">
              Already have an account?
              <Link to="/login" className="ml-1 font-semibold text-cyan-700 hover:text-cyan-800">
                Login
              </Link>
            </div>
          </div>

          <div className="relative hidden bg-linear-to-br from-teal-800 via-cyan-700 to-sky-700 p-8 text-white lg:flex lg:flex-col lg:justify-between">
            <div className="absolute right-8 top-8 h-16 w-16 rounded-2xl border border-white/30 bg-white/10 backdrop-blur-sm" />
            <div className="inline-flex w-fit rounded-full border border-white/35 px-4 py-1 text-sm font-medium tracking-wide">
              Start Learning Today
            </div>
            <div>
              <h1 className="text-3xl font-bold leading-tight">
                Create your account
              </h1>
              <p className="mt-3 max-w-xs text-sm text-cyan-100/95">
                Join as a student, teacher, or admin and unlock your learning space.
              </p>
              <div className="mt-6 flex flex-wrap gap-2 text-xs">
                <span className="rounded-full border border-white/25 bg-white/10 px-3 py-1">Student</span>
                <span className="rounded-full border border-white/25 bg-white/10 px-3 py-1">Teacher</span>
                <span className="rounded-full border border-white/25 bg-white/10 px-3 py-1">Admin</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Signup
