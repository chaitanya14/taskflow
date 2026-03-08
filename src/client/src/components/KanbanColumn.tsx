import type { Task } from '../api';
import { TaskCard } from './TaskCard';

interface Props {
  title: string;
  tasks: Task[];
  onTaskClick?: (task: Task) => void;
}

const columnLabels: Record<string, string> = {
  todo: 'To Do',
  in_progress: 'In Progress',
  in_review: 'In Review',
  done: 'Done',
};

export function KanbanColumn({ title, tasks, onTaskClick }: Props) {
  const label = columnLabels[title] ?? title;

  return (
    <section
      className="flex w-72 shrink-0 flex-col rounded-xl bg-surface-100 p-3"
      aria-label={`${label} column`}
    >
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-sm font-semibold text-surface-700">{label}</h2>
        <span className="rounded-full bg-surface-200 px-2 py-0.5 text-xs font-medium text-surface-600">
          {tasks.length}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-2 overflow-y-auto">
        {tasks.map((task) => (
          <TaskCard key={task.id} task={task} onClick={onTaskClick} />
        ))}
        {tasks.length === 0 && (
          <p className="py-8 text-center text-xs text-surface-400">
            No tasks
          </p>
        )}
      </div>
    </section>
  );
}
