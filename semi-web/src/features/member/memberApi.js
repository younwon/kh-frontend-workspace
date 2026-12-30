import { api } from "../../api/axios";

// 회원가입 : POST /api/members => 201, 본문 없음
export const signUp = (member) => api.post("/api/members", member);

// 로그인 : POST /api/auth/login => { memberId, memberName, role, accessToken, refreshToken}
export const login = (member) => api.post("/api/auth/login", member);

// 내 정보조회 : GET /api/members/me => {memberId, memberName, role }
export const getMe = () => api.get("/api/members/me");

// 비밀번호 변겅 : PATCH /api/members, 본문 {memberPwd, updatePwd}
export const changePassword = (form) => api.patch("/api/members", form);

// 회원탈퇴 : DELETE /api/members, { passwrod }
export const deleteAccount = (password) =>
  api.delete("/api/members", { data: { password } }); //axios.delete는 본문이 다르게 생김
