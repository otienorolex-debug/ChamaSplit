import axios from "axios";
import { auth } from "./firebase"; // Adjust path to your firebase config file

const api = axios.create({
  baseURL: "http://localhost:8000/api",
});

// Automatically attach the Firebase token to every request
api.interceptors.request.use(
  async (config) => {
    const user = auth.currentUser;
    if (user) {
      const token = await user.getIdToken();
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default api;
