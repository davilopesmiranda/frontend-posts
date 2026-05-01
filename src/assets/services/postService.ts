import axios from "axios";
import type { Post } from "../../types";

const API_URL = "http://localhost:8080/posts";

function getAuthHeader() {
  const token = localStorage.getItem("token");
  return { Authorization: `Bearer ${token}` };
}

export async function getPosts(): Promise<Post[]> {
  const response = await axios.get(API_URL, { headers: getAuthHeader() });
  return response.data;
}

export async function getPostById(id: number): Promise<Post> {
  const response = await axios.get(`${API_URL}/${id}`, { headers: getAuthHeader() });
  return response.data;
}

export async function createPost(post: Partial<Post>): Promise<Post> {
  const response = await axios.post(API_URL, post, { headers: getAuthHeader() });
  console.log("Resposta do backend:", response.data);
  return response.data;
}

export async function updatePost(id: number, post: Partial<Post>): Promise<Post> {
  const response = await axios.put(`${API_URL}/${id}`, post, { headers: getAuthHeader() });
  return response.data;
}

export async function deletePost(id: number): Promise<void> {
  await axios.delete(`${API_URL}/${id}`, { headers: getAuthHeader() });
}