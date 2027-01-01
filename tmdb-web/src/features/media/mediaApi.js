import { api } from "../../api/axios";

// 목록
export const getMedia = (page) =>
  api.get("/api/media", { params: { page } }).then((res) => res.data);

// 상세
export const getContent = (mediaType, mediaId) =>
  api.get(`/api/media/${mediaType}/${mediaId}`).then((res) => res.data);
