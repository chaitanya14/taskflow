import type { Task } from '../api';
import clsx from 'clsx';

interface Props {
  task: Task;
  onClick?: (task: Task) => void;
}

const statusColors: Record<Task['status'], string> = {
  todo: 'bg-surface-200 text-surface-700',
  in_progress: 'bg-brand-100 text-brand-700',
  in_review: 'bg-warning-50 text-warning-700',
  done: 'bg-success-50 text-success-700',
};

export function TaskCard({ task, onClick }: Props) {
  return (
    <button
      type="button"
      onClick={() => onClick?.(task)}
      className="card w-full cursor-pointer p-3 text-left transition-shadow hover:shadow-dropdown"
    >
      <h3 className="text-sm font-medium text-surface-900">{task.title}</h3>
      {task.description && (
        <p className="mt-1 line-clamp-2 text-xs text-surface-500">
          {task.description}
        </p>
      )}
      <div className="mt-2">
        <span
          className={clsx(
            'inline-block rounded-full px-2 py-0.5 text-xs font-medium',
            statusColors[task.status],
          )}
        >
          {task.status.replace('_', ' ')}
        </span>
      </div>
    </button>
  );
}
