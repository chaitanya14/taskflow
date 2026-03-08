import { api } from './client';

export interface Task {
  id: string;
  title: string;
  description?: string;
  status: 'todo' | 'in_progress' | 'in_review' | 'done';
  assigneeId?: string;
  boardId: string;
  position: number;
  createdAt: string;
  updatedAt: string;
}

export interface CreateTaskPayload {
  title: string;
  description?: string;
  status?: Task['status'];
  assigneeId?: string;
  boardId: string;
}

export interface UpdateTaskPayload {
  title?: string;
  description?: string;
  status?: Task['status'];
  assigneeId?: string;
  position?: number;
}

export async function getTasks(params?: {
  boardId?: string;
  status?: Task['status'];
  assigneeId?: string;
}): Promise<Task[]> {
  const { data } = await api.get<Task[]>('/tasks', { params });
  return data;
}

export async function createTask(payload: CreateTaskPayload): Promise<Task> {
  const { data } = await api.post<Task>('/tasks', payload);
  return data;
}

export async function updateTask(
  id: string,
  payload: UpdateTaskPayload,
): Promise<Task> {
  const { data } = await api.patch<Task>(`/tasks/${id}`, payload);
  return data;
}

export async function deleteTask(id: string): Promise<void> {
  await api.delete(`/tasks/${id}`);
}
