import { ref, onMounted } from 'vue';
import { getCourses } from '../services/courseService';
import type { Course } from "../interfaces/Course";

export function useCourses() {
    const courses = ref<Course[]>([]);
    const error = ref("");
    const loading = ref(false);

    async function loadCourses() {
        loading.value = true;
        error.value = "";

        try {
            courses.value = await getCourses();
        } catch (err: any) {
            error.value = err.message;
        } finally {
            loading.value = false;
        }
    }

    onMounted(loadCourses);

    return {
        courses,
        loading,
        error,
        loadCourses
    }
}