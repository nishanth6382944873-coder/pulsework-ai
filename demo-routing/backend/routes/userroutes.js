const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/authmiddleware");

const {
  createUser,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser
} = require("../controllers/usercontroller");

// User routes
router.post("/", protect, createUser);
router.get("/", getAllUsers);
router.get("/:id", getUserById);
router.put("/:id", protect, updateUser);
router.patch("/:id", protect, updateUser);
router.delete("/:id", protect, deleteUser);

module.exports = router;
