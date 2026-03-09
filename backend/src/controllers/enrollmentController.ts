import { Request, Response } from "express";
import { readJSON, writeJSON } from "../utils/fileHandler.js";
import { Enrollment } from "../interfaces/Enrollment.js";

export async function createEnrollment(req: Request, res: Response) {
  try {
    const { name, email, courseId } = req.body;

    if (!name || !email || !courseId) {
      return res.status(400).json({
        message: "Nome, e-mail e curso são obrigatórios"
      });
    }

    const emailRegex = /\S+@\S+\.\S+/;

    if(!emailRegex.test(email)) {
        return res.status(400).json({
            message: "E-mail inválido"
        });
    }

    const enrollments: Enrollment[] = await readJSON("./src/data/enrollments.json");
    const courses = await readJSON("./src/daa/courses.json");

    const courseExists = courses.find((courses: any) => courseExists.id === courseId);

    if (!courseExists) {
        return res.status(400).json({
            message: "Curso não encontrado"
        });
    }

    const alreadyEnrolled = enrollments.find((enrollment) => enrollment.email === email && enrollment.courseId === courseId);

    if (alreadyEnrolled) {
        return res.status(400).json({
            message: "Aluno já matriculado neste curso"
        });
    }

    const newEnrollment: Enrollment = {
      id: enrollments.length + 1,
      name,
      email,
      courseId
    };

    enrollments.push(newEnrollment);

    await writeJSON("./src/data/enrollments.json", enrollments);

    return res.status(201).json({
      message: "Matrícula realizada com sucesso",
      data: newEnrollment
    });

  } catch (error) {
    return res.status(500).json({
      message: "Erro ao realizar matrícula"
    });
  }
}