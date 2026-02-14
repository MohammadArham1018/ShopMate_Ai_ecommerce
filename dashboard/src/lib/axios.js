import axios from "axios";

export const axiosInstance = axios.create({
  baseURL: "https://ecommerce-backend-code-cfin.onrender.com/api/v1",

  withCredentials: true,
});
