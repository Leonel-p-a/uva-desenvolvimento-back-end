import { Request, Response } from "express";
import { createEnrollmentService } from "../services/enrollmentService.js";
import { AppError } from "../errors/AppError.js";

export async function createEnrollment(req: Request, res: Response) {
  try {
    const result = await createEnrollmentService(req.body);

    return res.status(201).json({
      message: "Matrícula realizada com sucesso",
      data: result
    });

  } catch (error: any) {
    if (error instanceof AppError) {
        return res.status(error.statusCode).json({
            message: error.message
        });
    }

    return res.status(500).json({
      message: error.message
    });
  }
}