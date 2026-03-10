import { readJSON, writeJSON } from "../utils/fileHandler.js";
import { Enrollment } from "../interfaces/Enrollment.js";
import { CreateEnrollmentDTO } from "../interfaces/CreateEnrollmentDTO.js";
import { Course } from "../interfaces/Course.js";
import { AppError } from "../errors/AppError.js";

export async function createEnrollmentService(data: CreateEnrollmentDTO) {
    const { name, email, courseId } = data;

    if (!name || !email || !courseId) {
      throw new AppError("Nome, e-mail e curso são obrigatórios", 400);
    }

    const emailRegex = /\S+@\S+\.\S+/;

    if(!emailRegex.test(email)) {
        throw new AppError("E-mail inválido", 400);
    }

    const enrollments: Enrollment[] = await readJSON("./src/data/enrollments.json");
    const courses: Course[] = await readJSON("./src/data/courses.json");

    const courseExists = courses.find((course: Course) => course.id === courseId);

    if (!courseExists) {
        throw new AppError("Curso não encontrado", 404);
    }

    const alreadyEnrolled = enrollments.find((enrollment) => enrollment.email === email && enrollment.courseId === courseId);

    if (alreadyEnrolled) {
        throw new AppError("Aluno(a) já matriculado(a) neste curso", 409);
    }

    const newEnrollment: Enrollment = {
      id: enrollments.length + 1,
      name,
      email,
      courseId
    };

    enrollments.push(newEnrollment);

    await writeJSON("./src/data/enrollments.json", enrollments);

    return newEnrollment;
}