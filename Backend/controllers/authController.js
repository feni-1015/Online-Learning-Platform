import User from "../models/User.js"
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"



// ==============================
// SIGNUP CONTROLLER
// ==============================

export const registerUser = async (req, res) => {

  try {

    const { name, email, password, role } = req.body

    // Check if user already exists
    const userExists = await User.findOne({ email })

    if (userExists) {
      return res.status(400).json({
        message: "User already exists"
      })
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10)

    // Create user
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role
    })

    res.status(201).json({
      message: "Signup successful",
      user
    })

  } catch (error) {

    console.log(error)

    res.status(500).json({
      message: "Server error"
    })

  }

}



// ==============================
// LOGIN CONTROLLER
// ==============================

export const loginUser = async (req, res) => {

  try {

    const { email, password } = req.body

    // Check user exists
    const user = await User.findOne({ email })

    if (!user) {
      return res.status(400).json({
        message: "User not found"
      })
    }

    // Compare password
    const isMatch = await bcrypt.compare(
      password,
      user.password
    )

    if (!isMatch) {
      return res.status(400).json({
        message: "Invalid password"
      })
    }

    // Create token
    const token = jwt.sign(
      {
        id: user._id,
        role: user.role
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "1d"
      }
    )

    res.status(200).json({
      message: "Login successful",
      token,
      user
    })

  } catch (error) {

    console.log(error)

    res.status(500).json({
      message: "Server error"
    })

  }

}