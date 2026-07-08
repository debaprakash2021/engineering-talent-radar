import api from "./api";

export async function getInsights() {
  const response = await api.get("/api/v1/insights");

  return response.data;
}