import axios from "axios";

const apiClient = axios.create({
  baseURL: "https://6a3f70139b6d371e8380ce59.mockapi.io/api/v1",
  headers: {
    "Content-Type": "application/json",
  },
});

export default apiClient;
