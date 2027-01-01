import { api } from "../../api/axios";

// 목록 : GET /api/boards?page={pageNo} : [{...}, {...}, ... ]
export const getBoards = (page) =>
  api.get("/api/boards", { params: { page } }).then((res) => res.data);

// 상세 : GET /api/boards/{boardNo} : {VO}
export const getBoard = (boardNo) =>
  api.get(`/api/boards/${boardNo}`).then((res) => res.data);

// 삭제 : DELETE /api/boards/{boardNo}
export const deleteBoard = (boardNo) => api.delete(`/api/boards/${boardNo}`);

// 작성 : POST /api/boards (multipart/form-data)
export const createBoard = (formData) => api.post("/api/boards", formData);

// 수정 : PATCH /api/boards/{boardNo}
export const updateBoard = (boardNo, formData) =>
  api.patch(`/api/boards/${boardNo}`, formData);
