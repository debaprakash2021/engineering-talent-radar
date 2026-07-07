import axios from "axios";

const API_BASE_URL = "http://localhost:5000/api/v1";

export async function getSnapshots() {
  const response = await axios.get(
    `${API_BASE_URL}/snapshots`
  );

  return response.data;
}