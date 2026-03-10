<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue';
import { getCourses } from '../services/courseService';
import type { Course } from "../interfaces/Course";
import { createEnrollment } from '../services/enrollmentService';

const courses = ref<Course[]>([]);

const form = reactive({
    name: "",
    email: "",
    courseId: ""
});

const message = ref("");
const error = ref("");

async function loadCourses() {
    try {
        courses.value = await getCourses();
    } catch (error) {
        console.error(error);
    }
}

async function submitForm() {
    message.value = "";
    error.value = "";

    try {
        await createEnrollment({
            name: form.name,
            email: form.email,
            courseId: Number(form.courseId)
        });

        message.value = "Matrícula realizada com sucesso";

        form.name = "";
        form.email = "";
        form.courseId = "";
    } catch (err: any) {
        error.value = err.message;
    }
}

onMounted(loadCourses);
</script>

<template>
    <div class="container">
        <h2>Formulário de matrícula</h2>

        <form @submit.prevent="submitForm">
            <div>
                <label>Nome Completo</label>
                <input v-model="form.name" type="text">
            </div>

            <div>
                <label>E-mail</label>
                <input v-model="form.email" type="text">
            </div>

            <div>
                <label>Curso</label>

                <select v-model="form.courseId">
                    <option value="" disabled selected>Selecione um curso</option>

                    <option v-for="course in courses" :key="course.id" :value="course.id">
                        {{ course.name }}
                    </option>
                </select>
            </div>

            <button type="submit">Matricular</button>
        </form>

        <p v-if="message">{{  message  }}</p>
        <p v-if="error">{{  error  }}</p>
    </div>
</template>

<style scoped></style>
