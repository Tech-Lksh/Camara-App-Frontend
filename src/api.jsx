import axios from "axios";

const API = axios.create({
  baseURL: "https://camara-app-backend-1.onrender.com/api/photo"
});

export const uploadPhoto = (image) =>
  API.post("/upload", { image });
