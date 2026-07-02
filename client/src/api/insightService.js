import api from "./axios";

export const getInsights = async () => {
  const response = await api.get("/v1/insights");

  return response.data;
};