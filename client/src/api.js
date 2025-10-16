import axios from "axios";

// Create Axios instance
const API = axios.create({
  baseURL: "http://localhost:5050/api", // backend URL
});

// Automatically attach token if exists
API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

export default API;
