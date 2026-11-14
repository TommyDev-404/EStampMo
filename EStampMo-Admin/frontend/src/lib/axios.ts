import axios from "axios";

const baseUrl = "http://localhost:3000";

export const api = axios.create({
  baseURL: baseUrl,
  withCredentials: true,
});