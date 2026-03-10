<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { getCourses } from '../services/courseService';
import type { Course } from "../interfaces/Course";

const courses = ref<Course[]>([]);

async function loadCourses() {
    try {
        courses.value = await getCourses();
    } catch (error) {
        console.error(error);
    }
}

onMounted(loadCourses);
</script>

<template>
    <div class="container">
        <h2>Formulário de matrícula</h2>

        <form>
            <div>
                <label>Nome Completo</label>
                <input type="text">
            </div>

            <div>
                <label>E-mail</label>
                <input type="text">
            </div>

            <div>
                <label>Curso</label>

                <select>
                    <option disabled selected>Selecione um curso</option>

                    <option
                        v-for="course in courses"
                        :key="course.id"
                        :value="course.id"
                    >
                        {{  course.name }}
                    </option>
                </select>
            </div>

            <button type="submit">Matricular</button>
        </form>
    </div>
</template>

<style scoped>

</style>
