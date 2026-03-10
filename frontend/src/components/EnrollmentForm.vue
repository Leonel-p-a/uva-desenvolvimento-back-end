<script setup lang="ts">
import { ref, reactive } from 'vue';
import { createEnrollment } from '../services/enrollmentService';
import { useCourses } from '../composables/useCourses';

const { courses, loading, error } = useCourses();

const form = reactive({
    name: "",
    email: "",
    courseId: ""
});

const message = ref("");
const formError = ref("");

async function submitForm() {
    message.value = "";
    formError.value = "";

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
        formError.value = err.message;
    }
}
</script>

<template>
    <div class="container">
        <h2>Formulário de matrícula</h2>

        <form @submit.prevent="submitForm">
            <div class="formField">
                <label>* Nome Completo</label>
                <input v-model="form.name" type="text">
            </div>

            <div class="formField">
                <label>* E-mail</label>
                <input v-model="form.email" type="text">
            </div>

            <div class="formField">
                <label>* Curso</label>

                <select v-model="form.courseId" :disabled="loading">
                    <option value="" disabled selected>Selecione um curso</option>

                    <option v-for="course in courses" :key="course.id" :value="course.id">
                        {{ course.name }}
                    </option>
                </select>
            </div>

            <button type="submit" :disabled="loading">{{ loading ? "Enviando..." : "Matricular" }}</button>
        </form>

        <p v-if="message" id="success-message">{{  message  }}</p>
        <p v-if="formError" id="form-error-message">{{  formError }}</p>
        <p v-if="error" id="error-message">{{  error  }}</p>
        <!-- <p>algo</p> -->
    </div>
</template>

<style scoped>
    .container {
        background-color: rgb(240, 240, 240);
        min-width: 250px;
        max-width: 600px;
        width: 500px;
        height: 350px;
        padding: 20px;
        border-radius: 10px;
        display: flex;
        flex-direction: column;
        gap: 25px;

        h2 {
            color: rgb(52, 0, 100);
            padding: 0;
            margin: 0;
        }

        form {
            display: flex;
            flex-direction: column;
            gap: 10px;

            .formField {
                display: flex;
                flex-direction: column;
                gap: 5px;

                label {
                    font-weight: bold;
                }
            }

            button {
                margin-top: 10px;
                padding: 10px;
                min-width: 100px;
                width: 200px;
                max-width: 200px;
                align-self: center;
                background-color: rgb(92, 146, 92);
                color: rgb(255, 255, 255);
                border: none;
                border-radius: 5px;
                cursor: pointer;
            }

            button:hover {
                background-color: rgb(0, 128, 0);
            }
        }

        p#success-message {
            color: rgb(0, 128, 0);
        }

        p#form-error-message, p#error-message {
            color: rgb(255, 0, 0);
        }
    }
</style>
