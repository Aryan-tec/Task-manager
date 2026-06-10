export interface Task {
  id: string;
  title: string;
  description: string;
  dueDate: string | null; // ISO date string e.g. "2025-06-15"
  completed: boolean;
  createdAt: string; // ISO datetime string
}

export type CreateTaskInput = Pick<Task, "title" | "description" | "dueDate">;
export type UpdateTaskInput = Partial<Pick<Task, "title" | "description" | "dueDate" | "completed">>;
