import axios from "axios";

// Backend API'nin temel adresi
const API_BASE = "https://localhost:7256/api";

// Tüm görevleri getiren fonksiyon
export async function getTasks() {
    const response = await axios.get(`${API_BASE}/tasks`);
    return response.data;
}

// Yeni görev ekleyen fonksiyon
export async function addTask(task) {
    const response = await axios.post(`${API_BASE}/tasks`, task);
    return response.data;
}

export async function deleteTask(id) {
    const response = await fetch(`https://localhost:7256/api/tasks/${id}`, {
        method: "DELETE"
    });

    if (!response.ok) {
        throw new Error("Görev silinemedi");
    }

    return true;
}

export async function updateTask(task) {
    const response = await fetch(`${API_BASE}/tasks`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(task),
    });

    if (!response.ok) {
        throw new Error("Görev güncellenemedi");
    }

    return await response.json();
}
