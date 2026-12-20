import axios from "axios";

// 한곳에서 관리하기
const api = axios.create({
  baseURL: "http://localhost:8009",
});

export const getHumans = () => api.get("/humans").then((res) => res.data.data);

export const getHuman = (humanNo) =>
  api.get(`/humans/${humanNo}`).then((res) => res.data.data);

// POST 요청 보낼 때 객체로 보내야함
export const createHuman = (human) => api.post("/humans", human);

export const deleteHuman = (humanNo) => api.delete(`/humans/${humanNo}`);

// REST방식의 현실적인 최소 조건
// 주소(URL)은 '무엇'을, 메소드는 '어떻게'를 => 요청
// 주소 => 명사로 작성하기
// 응답은 상태코드 => 결과
