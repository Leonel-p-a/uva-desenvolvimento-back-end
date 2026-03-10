import { API_BASE_URL } from "../config/api";
import type { Enrollment } from "../interfaces/Enrollment";

export async function createEnrollment(data: Enrollment) {

    const response = await fetch(`${API_BASE_URL}/matricula`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    });

    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.message);
    }

    return result;
}