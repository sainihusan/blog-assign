import api from "./api";

export const postService = {
  getAllPosts(params = {}) {
    return api.get("/posts", { params });
  },
  getMyPosts(params = {}) {
    return api.get("/posts/mine", { params });
  },
  getPost(id) {
    return api.get(`/posts/${id}`);
  },
  createPost(payload) {
    return api.post("/posts", payload);
  },
  updatePost(id, payload) {
    return api.put(`/posts/${id}`, payload);
  },
  deletePost(id) {
    return api.delete(`/posts/${id}`);
  }
};
