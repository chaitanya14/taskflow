import { api } from './client';

export interface Board {
  id: string;
  name: string;
  description?: string;
  ownerId: string;
  createdAt: string;
  updatedAt: string;
}

export async function getBoards(): Promise<Board[]> {
  const { data } = await api.get<Board[]>('/boards');
  return data;
}

export async function getBoard(id: string): Promise<Board> {
  const { data } = await api.get<Board>(`/boards/${id}`);
  return data;
}
