import { api } from "../../api/axios";

//회원가입
export const signUp = (member) => api.post("/api/members", member);

//로그인
export const login = (member) => api.post("/api/auth/login", member);

//내 정보조회
export const getMe = () => api.get("/api/members/me");
