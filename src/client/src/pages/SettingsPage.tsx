import { useAuth } from '../context/AuthContext';
import { Layout } from '../components';

export function SettingsPage() {
  const { user } = useAuth();

  return (
    <Layout>
      <div className="mx-auto max-w-2xl px-6 py-8">
        <h1 className="text-lg font-semibold text-surface-900">Settings</h1>

        <section className="card mt-6 p-6">
          <h2 className="text-sm font-semibold text-surface-700">Profile</h2>
          <div className="mt-4 space-y-4">
            <div>
              <label htmlFor="settings-name" className="label">
                Name
              </label>
              <input
                id="settings-name"
                type="text"
                className="input"
                defaultValue={user?.name ?? ''}
                placeholder="Your name"
              />
            </div>
            <div>
              <label htmlFor="settings-email" className="label">
                Email
              </label>
              <input
                id="settings-email"
                type="email"
                className="input"
                defaultValue={user?.email ?? ''}
                disabled
              />
              <p className="mt-1 text-xs text-surface-400">
                Email cannot be changed.
              </p>
            </div>
          </div>
          <div className="mt-6">
            <button className="btn-primary text-sm">Save changes</button>
          </div>
        </section>

        <section className="card mt-6 p-6">
          <h2 className="text-sm font-semibold text-danger-700">Danger zone</h2>
          <p className="mt-2 text-sm text-surface-500">
            Permanently delete your account and all associated data.
          </p>
          <button className="btn-danger mt-4 text-sm">Delete account</button>
        </section>
      </div>
    </Layout>
  );
}
