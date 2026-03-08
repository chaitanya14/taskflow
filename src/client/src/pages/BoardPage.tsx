import { Layout, KanbanColumn, Spinner } from '../components';
import { useTasks } from '../hooks';
import type { Task } from '../api';

const COLUMNS: Task['status'][] = ['todo', 'in_progress', 'in_review', 'done'];

export function BoardPage() {
  const { data: tasks, isLoading, error } = useTasks();

  const grouped = COLUMNS.reduce(
    (acc, status) => {
      acc[status] = tasks?.filter((t) => t.status === status) ?? [];
      return acc;
    },
    {} as Record<Task['status'], Task[]>,
  );

  return (
    <Layout>
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between border-b border-surface-200 px-6 py-4">
          <h1 className="text-lg font-semibold text-surface-900">Board</h1>
          <button className="btn-primary text-sm">+ New Task</button>
        </div>

        {isLoading ? (
          <div className="flex flex-1 items-center justify-center">
            <Spinner size="lg" />
          </div>
        ) : error ? (
          <div className="flex flex-1 items-center justify-center">
            <p className="text-sm text-danger-500">
              Failed to load tasks. Please try again.
            </p>
          </div>
        ) : (
          <div className="flex flex-1 gap-4 overflow-x-auto p-6">
            {COLUMNS.map((status) => (
              <KanbanColumn
                key={status}
                title={status}
                tasks={grouped[status]}
              />
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}
