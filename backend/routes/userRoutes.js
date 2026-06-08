const express = require("express");
const userController = require("../controllers/userController");
const { protect, requireRole } = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");

const router = express.Router();

router.use(protect);

router.get("/profile", userController.getProfile);
router.put("/profile", userController.updateProfile);
router.post("/profile-picture", upload.single("avatar"), userController.uploadAvatar);
router.get("/dashboard", userController.getDashboard);
router.get("/", requireRole("admin"), userController.listUsers);

module.exports = router;
