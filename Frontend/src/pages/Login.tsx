import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"

const Login = () => {
  const navigate = useNavigate()

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)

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
        navigate("/admin", { replace: true })
      }
      else if (role === "student") {
        navigate("/student", { replace: true })
      }
      else if (role === "teacher") {
        navigate("/teacher", { replace: true })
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
    <div className="relative min-h-screen overflow-hidden bg-linear-to-br from-[#ecfeff] via-[#dbeafe] to-[#bfdbfe] px-4 py-10">
      <div className="pointer-events-none absolute -top-28 -left-24 h-72 w-72 animate-pulse rounded-full bg-cyan-300/45 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-28 -right-20 h-80 w-80 animate-pulse rounded-full bg-blue-400/35 blur-3xl" />
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-64 w-64 -translate-x-1/2 rounded-full bg-sky-200/40 blur-3xl" />

      <div className="mx-auto flex min-h-[calc(100vh-5rem)] w-full max-w-4xl items-center justify-center">
        <div className="grid h-auto w-full overflow-hidden rounded-[28px] border border-white/60 bg-white/80 shadow-[0_35px_90px_-35px_rgba(8,47,73,0.58)] backdrop-blur-xl sm:min-h-155 lg:h-155 lg:grid-cols-2">
          <div className="relative hidden bg-linear-to-br from-sky-800 via-sky-700 to-cyan-700 p-8 text-white lg:flex lg:flex-col lg:justify-between">
            <div className="absolute right-8 top-8 h-16 w-16 rounded-2xl border border-white/30 bg-white/10 backdrop-blur-sm" />
            <div className="inline-flex w-fit rounded-full border border-white/35 px-4 py-1 text-sm font-medium tracking-wide">
              Online Learning Platform
            </div>
            <div>
              <h1 className="text-3xl font-bold leading-tight">
                Welcome back
              </h1>
              <p className="mt-3 max-w-xs text-sm text-cyan-100/95">
                Continue your journey, access courses, and keep your progress moving.
              </p>
              <div className="mt-6 space-y-3 text-sm text-cyan-100">
                <p className="rounded-xl border border-white/25 bg-white/10 px-3 py-2">Track learning progress in one place</p>
                <p className="rounded-xl border border-white/25 bg-white/10 px-3 py-2">Manage your role-based dashboard instantly</p>
              </div>
            </div>
          </div>

          <div className="flex h-full flex-col p-6 sm:p-10">
            <h2 className="text-3xl font-black tracking-tight text-slate-800 sm:text-4xl">
              Sign in
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Use your email and password to access your account.
            </p>

            <form
              className="mt-auto space-y-5 pt-7"
              onSubmit={handleSubmit}
            >
              <div>
                <label className="mb-1.5 block text-sm font-semibold text-slate-700" htmlFor="email">
                  Email
                </label>
                <input
                  className="h-11 w-full rounded-xl border border-slate-300 bg-white px-3 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-200"
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label className="block text-sm font-semibold text-slate-700" htmlFor="password">
                    Password
                  </label>
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="text-xs font-semibold text-sky-700 hover:text-sky-900"
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
                <input
                  className="h-11 w-full rounded-xl border border-slate-300 bg-white px-3 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-200"
                  type={showPassword ? "text" : "password"}
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>

              <button
                type="submit"
                className="mt-2 h-11 w-full rounded-xl bg-linear-to-r from-sky-600 to-cyan-600 font-semibold text-white shadow-lg shadow-sky-300/40 transition hover:from-sky-700 hover:to-cyan-700 active:scale-[0.99]"
              >
                Login
              </button>
            </form>

            <p className="mt-6 text-center text-sm text-slate-600">
              Don't have an account?
              <Link to="/" className="ml-1 font-semibold text-sky-600 hover:text-sky-700">
                Sign Up
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login
