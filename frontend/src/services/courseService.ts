import type { Course } from "../interfaces/Course";

export async function getCourses(): Promise<Course[]> {

  const response = await fetch("http://localhost:3000/api/cursos");

  if (!response.ok) {
    throw new Error("Erro ao buscar cursos");
  }

  const result = await response.json();

  return result.data;
}