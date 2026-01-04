// src/config/AxiosMessages.js
import axios from "axios";

const messagesAPI = axios.create({
  baseURL: "http://localhost:8080", // 👈 messages base server
  timeout: 10000,
  headers: { "Content-Type": "text/json" },
});

export default messagesAPI;
