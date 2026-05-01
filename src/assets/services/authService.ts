import axios from "axios";
import type { User } from "../../types";

const API_URL = "http://localhost:8080/auth";

export async function login(email: string, password: string): Promise<string> {
  const response = await axios.post(`${API_URL}/login`, { email, password });
  const token = response.data.token;
  localStorage.setItem("token", token);
  return token;
}

export async function signup(name: string, email: string, password: string): Promise<User> {
  const response = await axios.post(`${API_URL}/signup`, { name, email, password });
  return response.data;
}
