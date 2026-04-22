import express from "express"
import {
  getAllUsers,
  deleteUser
} from "../controllers/userController.js"

const router = express.Router()

router.get("/users", getAllUsers)

// NEW DELETE ROUTE
router.delete("/users/:id", deleteUser)

export default router