import { useQuery } from '@tanstack/react-query';
import { getBoards, getBoard } from '../api';

export function useBoards() {
  return useQuery({
    queryKey: ['boards'],
    queryFn: getBoards,
  });
}

export function useBoard(id: string) {
  return useQuery({
    queryKey: ['boards', id],
    queryFn: () => getBoard(id),
    enabled: !!id,
  });
}
