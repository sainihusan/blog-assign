const express = require("express");
const postController = require("../controllers/postController");
const { protect } = require("../middleware/authMiddleware");
const asyncHandler = require("../utils/asyncHandler");
const { verifyToken } = require("../utils/token");
const authService = require("../services/authService");

const router = express.Router();

// Optional auth lets public users read published posts while logged-in users can
// open their drafts from edit/detail screens.
const attachUserIfTokenExists = asyncHandler(async (req, res, next) => {
  const header = req.headers.authorization || "";

  if (!header.startsWith("Bearer ")) {
    return next();
  }

  const payload = verifyToken(header.slice("Bearer ".length));
  req.user = await authService.getCurrentUser(payload.id);
  next();
});

router.get("/", postController.listPosts);
router.get("/mine", protect, postController.listMyPosts);
router.get("/:id", attachUserIfTokenExists, postController.getPost);
router.post("/", protect, postController.createPost);
router.put("/:id", protect, postController.updatePost);
router.delete("/:id", protect, postController.deletePost);

module.exports = router;
