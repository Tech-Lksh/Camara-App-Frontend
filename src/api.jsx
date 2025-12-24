import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api/photo"
});

export const uploadPhoto = (image) =>
  API.post("/upload", { image });
