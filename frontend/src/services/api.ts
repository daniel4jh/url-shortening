import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000/api"
});

export async function shortenUrl(url: string, expiryDays?: number) {
  const res = await api.post("/shorten", { url, expiryDays });
  return res.data;
}

export default api;
