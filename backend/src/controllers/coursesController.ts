import { Request, Response } from "express";
import { getCoursesService } from "../services/courseService.js";

export async function getCourses(req: Request, res: Response) {
    try {
        const courses = await getCoursesService();

        return res.status(200).json({ data: courses });
    } catch (error) {
        res.status(500).json({ message: "Erro ao buscar cursos" });
    }
}