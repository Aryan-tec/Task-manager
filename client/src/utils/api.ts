import type { Task } from "../types/task";

const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export const api = {
  getTasks: async (search?: string): Promise<Task[]> => {
    const url = search
      ? `${BASE_URL}/tasks?search=${encodeURIComponent(search)}`
      : `${BASE_URL}/tasks`;
    const res = await fetch(url);
    if (!res.ok) throw new Error("Failed to fetch tasks");
    return res.json();
  },

  createTask: async (data: {
    title: string;
    description: string;
    dueDate: string | null;
  }): Promise<Task> => {
    const res = await fetch(`${BASE_URL}/tasks`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error("Failed to create task");
    return res.json();
  },

  updateTask: async (
    id: string,
    data: Partial<Pick<Task, "title" | "description" | "dueDate" | "completed">>
  ): Promise<Task> => {
    const res = await fetch(`${BASE_URL}/tasks/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error("Failed to update task");
    return res.json();
  },

  toggleTask: async (id: string): Promise<Task> => {
    const res = await fetch(`${BASE_URL}/tasks/${id}/toggle`, {
      method: "PATCH",
    });
    if (!res.ok) throw new Error("Failed to toggle task");
    return res.json();
  },

  deleteTask: async (id: string): Promise<void> => {
    const res = await fetch(`${BASE_URL}/tasks/${id}`, { method: "DELETE" });
    if (!res.ok) throw new Error("Failed to delete task");
  },
};
