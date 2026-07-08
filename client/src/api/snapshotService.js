import api from "./axios";

export async function getSnapshots() {
  const { data } = await api.get("/v1/snapshots");

  return data;
}