import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { api } from '../lib/api';
import DashboardCard from '../components/DashboardCard';

export default function AdminDashboardPage() {
  const { token } = useAuth();
  const [stats, setStats] = useState(null);

  useEffect(() => {
    api.admin.stats(token).then(setStats).catch(() => setStats(null));
  }, [token]);

  return (
    <div className="admin-grid">
      <section className="panel">
        <div className="section-head"><h2>Admin Dashboard</h2></div>
        <div className="stats-grid">
          <DashboardCard title="Users" value={stats?.totalUsers ?? 0} hint="All accounts" />
          <DashboardCard title="Active" value={stats?.activeUsers ?? 0} hint="Enabled users" tone="success" />
          <DashboardCard title="Tasks" value={stats?.totalTasks ?? 0} hint="All tasks" />
          <DashboardCard title="Assignments" value={stats?.totalAssignments ?? 0} hint="All assignments" />
        </div>
      </section>

      <div className="notice-card">
        <div className="eyebrow">Monitoring</div>
        <h3>System overview</h3>
        <p className="muted">
          The backend already exposes user, task, assignment, and note statistics. This screen is ready for charts and export tools later.
        </p>
        <div className="empty-state">New registrations: {stats?.newRegistrations ?? 0}</div>
      </div>
    </div>
  );
}
