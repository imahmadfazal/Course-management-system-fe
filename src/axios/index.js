import axios from "axios";


const getToken = () => {
  return localStorage.getItem("token");
}

const api = axios.create({
  baseURL: "http://localhost:4000",
   headers: {
    Authorization: `Bearer ${getToken()}`,
    "Content-Type": "application/json",

  },
  timeout: 10000,
});

export default api;


// Axios instance with base URL and default headers for authentication. This allows you to use `api` for all your HTTP requests, and it will automatically include the token from localStorage in the Authorization header.