import express from "express"
import {
  getAllUsers,
  deleteUser
} from "../controllers/userController.js"

const router = express.Router()

// GET ALL USERS
router.get("/", getAllUsers)

// DELETE USER
router.delete("/:id", deleteUser)

export default router