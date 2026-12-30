import { api } from "../../api/axios";

export const getComments = (boardNo) =>
  api.get("/api/comments", { params: { boardNo } }).then((res) => res.data);

export const createComment = (comment) => api.post("/api/comments", comment);
