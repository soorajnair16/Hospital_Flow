import api from "./api";

const TOKEN_KEY = "access_token";
const REFRESH_KEY = "refresh_token";

export function getToken() {
  return typeof window !== "undefined" ? localStorage.getItem(TOKEN_KEY) : null;
}

export function setToken(accessToken: string, refreshToken: string) {
  if (typeof window !== "undefined") {
    localStorage.setItem(TOKEN_KEY, accessToken);
    localStorage.setItem(REFRESH_KEY, refreshToken);
  }
}

export function clearToken() {
  if (typeof window !== "undefined") {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(REFRESH_KEY);
  }
}

export async function login(payload: { email: string; password: string }) {
  const response = await api.post("/auth/login", payload);
  setToken(response.data.access_token, response.data.refresh_token);
  return response.data;
}

export async function register(payload: { email: string; full_name: string; password: string; role: string }) {
  const response = await api.post("/auth/register", payload);
  setToken(response.data.access_token, response.data.refresh_token);
  return response.data;
}

export async function fetchProfile() {
  return api.get("/auth/me");
}
