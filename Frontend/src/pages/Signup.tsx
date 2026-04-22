import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"

const Signup = () => {

    const navigate = useNavigate()

    const [role, setRole] = useState('')
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        if (!name || !role || !email || !password) {
            alert("Please fill all fields");
            return;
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
            navigate("/login")

        } catch (error) {
            console.log(error)
            alert("Server error")
        }

    }

    return (
        <div className="flex justify-center items-center h-screen w-full bg-blue-100">
            <div className=" p-5 rounded-lg bg-blue-200 w-3/4 h-3/4 shadow-2xl flex flex-col lg:justify-around lg:w-1/3">
                <div className="text-2xl font-bold text-center mt-5">
                    <h4>Signup</h4>
                </div>
                <form className="p-3 flex flex-col h-3/4 lg:h-1/2 lg:justify-between mb-10" onSubmit={handleSubmit}>

                    <select className="lg:text-[18px] w-fit hover:bg-blue-100"
                        name="role"
                        id="role"
                        onChange={(e) => setRole(e.target.value)}
                    >
                        <option value="">Select Role</option>
                        <option value="admin">Admin</option>
                        <option value="student">Student</option>
                        <option value="teacher">Teacher</option>
                    </select>

                    <label className="lg:text-[18px] mt-4" htmlFor="Name">Enter Name</label>
                    <input
                        className="w-full border rounded-2xl cursor-pointer outline-0 pl-2 focus:border-2 focus:rounded-xl"
                        type="text"
                        id="Name"
                        name="Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />

                    <label className="lg:text-[18px] mt-2" htmlFor="email">Enter Email</label>
                    <input
                        className="w-full border rounded-2xl cursor-pointer outline-0 pl-2 focus:border-2 focus:rounded-xl"
                        type="email"
                        id="email"
                        name="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />

                    <label className="lg:text-[18px] mt-2" htmlFor="pass">Enter Password</label>
                    <input
                        className="w-full border rounded-2xl cursor-pointer outline-0 pl-2 focus:border-2 focus:rounded-xl"
                        type="password"
                        id="pass"
                        name="pass"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />

                    <div className="flex justify-center lg:mt-5">
                        <button type="submit" className="mt-5 border text-center rounded-full bg-blue-400 py-1 px-5 cursor-pointer active:scale-95 ">
                            Signup
                        </button>
                    </div>

                </form>
                <div className=" text-center mb-5">
                    Already have an account?
                    <Link to="/Login" className="text-blue-500 ml-1">
                        Login
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default Signup