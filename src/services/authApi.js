
import axios from "axios";

// Axios instance
const API = axios.create({
  baseURL: "http://localhost:3000"
});

// Register user
export const registerUser = async (userData) => {
  const response = await API.post("/users", userData);
  return response.data;
};

// Login user
export const loginUser = async (email) => {
  const response = await API.get("/users", {
    params: { email }
  });

  return response.data;
};

// Get user profile
export const getUserById = async (id) => {
  const response = await API.get(`/users/${id}`);
  return response.data;
};

// Check username
export const checkUsername = async (username) => {
  const response = await API.get("/users", {
    params: { username }
  });

  return response.data.length > 0;
};

export default API;
