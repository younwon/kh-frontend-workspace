import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8009",
});

export const getFoods = (pageNo) =>
  api.get("/foods", { params: { pageNo } }).then((res) => res.data.getFoodKr);

export const getFood = (id) =>
  api.get(`/foods/${id}`).then((res) => res.data?.getFoodKr.item[0]);
