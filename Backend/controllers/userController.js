import User from "../models/User.js"

export const getAllUsers = async (req, res) => {
  try {

    const users = await User.find()

    res.status(200).json({
      success: true,
      users
    })

  } catch (error) {

    console.log(error)

    res.status(500).json({
      message: error.message
    })

  }
}


// Delete User
export const deleteUser = async (req, res) => {
  try {

    const { id } = req.params

    await User.findByIdAndDelete(id)

    res.status(200).json({
      success: true,
      message: "User deleted successfully"
    })

  } catch (error) {

    console.log(error)

    res.status(500).json({
      success: false,
      message: error.message
    })

  }
}