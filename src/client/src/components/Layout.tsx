import type { ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import clsx from 'clsx';

interface Props {
  children: ReactNode;
}

const navItems = [
  { to: '/board', label: 'Board' },
  { to: '/settings', label: 'Settings' },
];

export function Layout({ children }: Props) {
  const { user, logout } = useAuth();
  const location = useLocation();

  return (
    <div className="flex h-screen flex-col">
      <header className="flex h-14 shrink-0 items-center justify-between border-b border-surface-200 bg-white px-4">
        <div className="flex items-center gap-6">
          <Link to="/" className="text-lg font-bold text-brand-700">
            TaskFlow
          </Link>
          <nav className="flex gap-1" aria-label="Main navigation">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={clsx(
                  'rounded-md px-3 py-1.5 text-sm font-medium transition-colors',
                  location.pathname === item.to
                    ? 'bg-brand-50 text-brand-700'
                    : 'text-surface-600 hover:bg-surface-100 hover:text-surface-900',
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        {user && (
          <div className="flex items-center gap-3">
            <span className="text-sm text-surface-600">{user.name}</span>
            <button
              onClick={() => logout()}
              className="btn-secondary text-xs"
            >
              Log out
            </button>
          </div>
        )}
      </header>

      <main className="flex-1 overflow-auto">{children}</main>
    </div>
  );
}
