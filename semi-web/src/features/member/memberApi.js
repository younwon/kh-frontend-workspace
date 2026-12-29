import { api } from "../../api/axios";

// 회원가입 : POST /api/members => 201, 본문 없음
export const signUp = (member) => api.post("/api/members", member);

// 로그인 : POST /api/auth/login => { memberId, memberName, role, accessToken, refreshToken}
export const login = (member) => api.post("/api/auth/login", member);

// 내 정보조회 : GET /api/members/me => {memberId, memberName, role }
export const getMe = () => api.get("/api/members/me");
