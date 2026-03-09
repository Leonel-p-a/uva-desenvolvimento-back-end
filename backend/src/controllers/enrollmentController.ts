import { Request, Response } from "express";
import { readJSON, writeJSON } from "../utils/fileHandler.js";
import { Enrollment } from "../interfaces/Enrollment.js";

export async function createEnrollment(req: Request, res: Response) {
  try {
    const { name, email, courseId } = req.body;

    if (!name || !email || !courseId) {
      return res.status(400).json({
        message: "Nome, email e curso são obrigatórios"
      });
    }

    const enrollments: Enrollment[] = await readJSON("./src/data/enrollments.json");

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