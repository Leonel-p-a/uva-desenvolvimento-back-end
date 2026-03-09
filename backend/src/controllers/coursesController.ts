import { Request, Response } from "express";
import { readJSON } from "../utils/fileHandler.js";

export async function getCourses(req: Request, res: Response) {
    try {
        const courses = await readJSON("./src/data/courses.json");
        res.status(200).json(courses);
    } catch (error) {
        res.status(500).json({ message: "Erro ao buscar cursos" });
    }
}