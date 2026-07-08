import api from "./axios";

export async function getInsights() {
  const { data } = await api.get("/v1/insights");

  return data;
}