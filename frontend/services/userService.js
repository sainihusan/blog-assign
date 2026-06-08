import api from "./api";

export const userService = {
  getProfile() {
    return api.get("/users/profile");
  },
  updateProfile(payload) {
    return api.put("/users/profile", payload);
  },
  uploadAvatar(file) {
    const formData = new FormData();
    formData.append("avatar", file);

    return api.post("/users/profile-picture", formData, {
      headers: {
        "Content-Type": "multipart/form-data"
      }
    });
  },
  getDashboard() {
    return api.get("/users/dashboard");
  }
};
