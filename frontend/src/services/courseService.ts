import type { Course } from "../interfaces/Course";
import { API_BASE_URL } from "../config/api";

export async function getCourses(): Promise<Course[]> {

  const response = await fetch(`${API_BASE_URL}/cursos`);

  if (!response.ok) {
    throw new Error("Erro ao buscar cursos");
  }

  const result = await response.json();

  return result.data;
}