import axios from "axios";

const apiClient = axios.create({
  baseURL: "/data",
  headers: {
    "Content-Type": "application/json",
  },
});

export default apiClient;
