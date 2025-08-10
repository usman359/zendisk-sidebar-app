import axios from "axios";

const BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "https://jsonplaceholder.typicode.com";

export const api = axios.create({
  baseURL: BASE_URL,
  headers: { "Content-Type": "application/json" },
});

export type User = {
  id: number;
  name: string;
  email: string;
  company?: { name?: string };
  address?: { city?: string };
  website?: string;
};

export type Post = {
  id: number;
  userId: number;
  title: string;
};

export async function fetchUsersByEmail(email: string) {
  const { data } = await api.get<User[]>(`/users`, { params: { email } });
  return data;
}

export async function fetchPostsByUserId(userId: number) {
  const { data } = await api.get<Post[]>(`/posts`, { params: { userId } });
  return data;
}
