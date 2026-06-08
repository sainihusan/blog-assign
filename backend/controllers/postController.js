const asyncHandler = require("../utils/asyncHandler");
const postService = require("../services/postService");

const listPosts = asyncHandler(async (req, res) => {
  const data = await postService.listPosts(req.query);

  res.json({
    success: true,
    data
  });
});

const listMyPosts = asyncHandler(async (req, res) => {
  const data = await postService.listPostsForUser(req.user, req.query);

  res.json({
    success: true,
    data
  });
});

const getPost = asyncHandler(async (req, res) => {
  const includeDrafts = Boolean(req.user);
  const post = await postService.getPostById(req.params.id, { includeDrafts });

  res.json({
    success: true,
    data: {
      post
    }
  });
});

const createPost = asyncHandler(async (req, res) => {
  const post = await postService.createPost(req.user, req.body);

  res.status(201).json({
    success: true,
    message: "Post created successfully.",
    data: {
      post
    }
  });
});

const updatePost = asyncHandler(async (req, res) => {
  const post = await postService.updatePost(req.params.id, req.user, req.body);

  res.json({
    success: true,
    message: "Post updated successfully.",
    data: {
      post
    }
  });
});

const deletePost = asyncHandler(async (req, res) => {
  const post = await postService.deletePost(req.params.id, req.user);

  res.json({
    success: true,
    message: "Post deleted successfully.",
    data: {
      post
    }
  });
});

module.exports = {
  listPosts,
  listMyPosts,
  getPost,
  createPost,
  updatePost,
  deletePost
};
