const crypto = require("crypto");
const AppError = require("../utils/AppError");
const { readJson, writeJson } = require("../utils/fileStore");
const { validatePost } = require("../utils/validation");
const authService = require("./authService");

const postsFile = "posts.json";

function makeExcerpt(content) {
  return content.length > 160 ? `${content.slice(0, 157)}...` : content;
}

function canModifyPost(user, post) {
  return user.role === "admin" || post.authorId === user.id;
}

function shapePost(post) {
  return {
    ...post,
    excerpt: makeExcerpt(post.content)
  };
}

async function listPosts(query = {}) {
  const page = Math.max(Number(query.page) || 1, 1);
  const limit = Math.min(Math.max(Number(query.limit) || 6, 1), 25);
  const search = String(query.search || "").trim().toLowerCase();
  const category = String(query.category || "").trim().toLowerCase();
  const authorId = String(query.authorId || "").trim();
  const status = String(query.status || "published").trim().toLowerCase();

  let posts = await readJson(postsFile);

  if (status !== "all") {
    posts = posts.filter((post) => post.status === status);
  }

  if (authorId) {
    posts = posts.filter((post) => post.authorId === authorId);
  }

  if (category) {
    posts = posts.filter((post) => post.category.toLowerCase() === category);
  }

  if (search) {
    posts = posts.filter((post) => {
      const haystack = [
        post.title,
        post.content,
        post.category,
        ...(post.tags || [])
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(search);
    });
  }

  const sortedPosts = posts.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
  const totalItems = sortedPosts.length;
  const totalPages = Math.max(Math.ceil(totalItems / limit), 1);
  const startIndex = (page - 1) * limit;
  const paginatedPosts = sortedPosts.slice(startIndex, startIndex + limit).map(shapePost);
  const categories = [...new Set((await readJson(postsFile)).map((post) => post.category))].sort();

  return {
    posts: paginatedPosts,
    categories,
    pagination: {
      page,
      limit,
      totalItems,
      totalPages,
      hasNextPage: page < totalPages,
      hasPreviousPage: page > 1
    }
  };
}

async function listPostsForUser(user, query = {}) {
  return listPosts({
    ...query,
    authorId: user.id,
    status: query.status || "all"
  });
}

async function getPostById(id, options = {}) {
  const posts = await readJson(postsFile);
  const post = posts.find((item) => item.id === id);

  if (!post) {
    throw new AppError("Post not found.", 404);
  }

  if (post.status !== "published" && !options.includeDrafts) {
    throw new AppError("Post not found.", 404);
  }

  return shapePost(post);
}

async function createPost(user, body) {
  const data = validatePost(body);
  const fullUser = await authService.findUserById(user.id);

  if (!fullUser) {
    throw new AppError("Author account was not found.", 404);
  }

  const posts = await readJson(postsFile);
  const now = new Date().toISOString();
  const post = {
    id: crypto.randomUUID(),
    title: data.title,
    content: data.content,
    category: data.category || "General",
    tags: data.tags || [],
    status: data.status || "published",
    authorId: fullUser.id,
    authorName: fullUser.name,
    createdAt: now,
    updatedAt: now
  };

  posts.push(post);
  await writeJson(postsFile, posts);

  return shapePost(post);
}

async function updatePost(id, user, body) {
  const data = validatePost(body, true);
  const posts = await readJson(postsFile);
  const postIndex = posts.findIndex((post) => post.id === id);

  if (postIndex === -1) {
    throw new AppError("Post not found.", 404);
  }

  const existingPost = posts[postIndex];

  if (!canModifyPost(user, existingPost)) {
    throw new AppError("Only the author or an admin can update this post.", 403);
  }

  const updatedPost = {
    ...existingPost,
    ...data,
    updatedAt: new Date().toISOString()
  };

  posts[postIndex] = updatedPost;
  await writeJson(postsFile, posts);

  return shapePost(updatedPost);
}

async function deletePost(id, user) {
  const posts = await readJson(postsFile);
  const post = posts.find((item) => item.id === id);

  if (!post) {
    throw new AppError("Post not found.", 404);
  }

  if (!canModifyPost(user, post)) {
    throw new AppError("Only the author or an admin can delete this post.", 403);
  }

  const remainingPosts = posts.filter((item) => item.id !== id);
  await writeJson(postsFile, remainingPosts);

  return shapePost(post);
}

module.exports = {
  listPosts,
  listPostsForUser,
  getPostById,
  createPost,
  updatePost,
  deletePost
};
