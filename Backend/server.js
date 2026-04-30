import express from "express"
import cors from "cors"
import dotenv from "dotenv"

import connectDB from "./config/db.js"

import authRoutes from "./routes/authRoutes.js"
import userRoutes from "./routes/userRoutes.js"
import adminRoutes from "./routes/adminRoutes.js"
import teacherRoutes from "./routes/teacherRoutes.js"
import studentRoutes from "./routes/studentRoutes.js"
import enrollmentRoutes from "./routes/enrollmentRoutes.js"
import materialRoutes from "./routes/materialRoutes.js"
import courseRoutes from "./routes/courseRoutes.js"

dotenv.config()

connectDB()

const app = express()

// Middleware
app.use(cors())
app.use(express.json())


// Routes
app.use("/api/auth", authRoutes)
app.use("/api/users", userRoutes)
app.use("/api/admin", adminRoutes)
app.use("/api/teacher", teacherRoutes)
app.use("/api/student", studentRoutes)
app.use("/api/enrollment", enrollmentRoutes)
app.use("/api/materials", materialRoutes)
app.use("/uploads", express.static("uploads"))
app.use("/api/courses", courseRoutes)

// Test route
app.get("/", (req, res) => {
  res.send("API running")
})

// Server start
const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})


