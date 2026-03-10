import { readJSON } from "../utils/fileHandler.js";

import { Course } from "../interfaces/Course.js";

export async function getCoursesService(): Promise<Course[]> {
    const courses: Course[] = await readJSON("./src/data/courses.json");

    return courses;
}