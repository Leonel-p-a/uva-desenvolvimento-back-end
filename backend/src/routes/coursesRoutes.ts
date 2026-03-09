import { Router } from "express";
import { getCourses } from "../controllers/coursesController.js";

const router = Router();

router.get("/courses", getCourses);

export default router;