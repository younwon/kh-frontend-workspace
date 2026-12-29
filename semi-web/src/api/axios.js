/*
    axios 인스턴스 생성, axios 인터셉터 설정
*/
import axios from "axios";

const API_URL = import.meta.env.API_URL ?? "http://localhost:8000";

export const api = axios.create({
  baseURL: API_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("accessToken");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});
