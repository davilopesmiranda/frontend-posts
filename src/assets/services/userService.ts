import axios from "axios";
import type { User } from "../../types";

const API_URL = "http://localhost:8080/users";

function getAuthHeader() {
  const token = localStorage.getItem("token");
  return { Authorization: `Bearer ${token}` };
}

export async function getUsers(): Promise<User[]> {
  const response = await axios.get(API_URL, { headers: getAuthHeader() });
  return response.data;
}

export async function createUser(user: Partial<User>): Promise<User> {
  const response = await axios.post(API_URL, user, { headers: getAuthHeader() });
  return response.data;
}

export async function updateUser(id: number, user: Partial<User>): Promise<User> {
  const response = await axios.put(`${API_URL}/${id}`, user, { headers: getAuthHeader() });
  return response.data;
}

export async function deleteUser(id: number): Promise<void> {
  await axios.delete(`${API_URL}/${id}`, { headers: getAuthHeader() });
}
