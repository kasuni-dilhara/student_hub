import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { api } from '../lib/api';
import { formatDate } from '../lib/format';
import DashboardCard from '../components/DashboardCard';

export default function DashboardPage() {
  const { token, user, isAdmin } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const result = await api.dashboard.get(token);
        if (active) setData(result);
      } catch (err) {
        if (active) setError(err.message || 'Unable to load dashboard');
      } finally {
        if (active) setLoading(false);
      }
    }

    load();
    return () => {
      active = false;
    };
  }, [token]);

  if (loading) return <div className="loading-bar" />;

  return (
    <div className="dashboard-grid">
      <section className="panel">
        <div className="dashboard-hero">
          <p className="eyebrow">Today</p>
          <h2>Welcome back, {user?.name || 'student'}.</h2>
          <p className="lead">Here is a quick snapshot of your academic load and the work waiting for you.</p>
        </div>

        {error ? <div className="empty-state" style={{ marginTop: '16px' }}>{error}</div> : null}

        <div className="stats-grid" style={{ marginTop: '18px' }}>
          <DashboardCard title="Total Tasks" value={data?.quickStats?.totalTasks ?? 0} hint="All tasks" />
          <DashboardCard title="Completed Tasks" value={data?.quickStats?.completedTasks ?? 0} hint="Done tasks" tone="success" />
          <DashboardCard title="Pending Assignments" value={data?.quickStats?.pendingAssignments ?? 0} hint="Need attention" tone="warn" />
          <DashboardCard title="Notes Count" value={data?.quickStats?.notesCount ?? 0} hint="Study notes" />
        </div>

        <div className="profile-grid" style={{ marginTop: '18px' }}>
          <div className="list-card">
            <div className="section-head"><h3>Today's Tasks</h3></div>
            <div className="resource-list">
              {data?.todaysTasks?.length ? data.todaysTasks.map((item) => (
                <div className="item-card" key={item._id}>
                  <strong>{item.title}</strong>
                  <div className="item-meta">
                    <span className="tag">{item.priority}</span>
                    <span className={`tag ${item.status === 'completed' ? 'success' : ''}`}>{item.status}</span>
                    <span className="muted">Due {formatDate(item.dueDate)}</span>
                  </div>
                </div>
              )) : <div className="empty-state">No tasks due today.</div>}
            </div>
          </div>

          <div className="list-card">
            <div className="section-head"><h3>Upcoming Assignments</h3></div>
            <div className="resource-list">
              {data?.upcomingAssignments?.length ? data.upcomingAssignments.map((item) => (
                <div className="item-card" key={item._id}>
                  <strong>{item.title}</strong>
                  <div className="item-meta">
                    <span className="tag">{item.subject}</span>
                    <span className={`tag ${item.status === 'submitted' ? 'success' : ''}`}>{item.status}</span>
                    <span className="muted">Due {formatDate(item.dueDate)}</span>
                  </div>
                </div>
              )) : <div className="empty-state">No upcoming assignments.</div>}
            </div>
          </div>
        </div>
      </section>

      <aside className="panel">
        <div className="section-head"><h3>Academic Snapshot</h3></div>
        <div className="notice-card">
          <div>
            <div className="eyebrow">GPA Summary</div>
            <h2>{data?.gpaSummary?.currentGpa ?? 0}</h2>
            <p className="muted">Based on {data?.gpaSummary?.totalEntries ?? 0} GPA entries.</p>
          </div>
          <div className="empty-state">
            This dashboard combines task, assignment, timetable, and GPA data from your backend.
          </div>
        </div>

        <div className="list-card" style={{ marginTop: '18px' }}>
          <div className="section-head"><h3>Next Classes</h3></div>
          <div className="resource-list">
            {data?.nextClasses?.length ? data.nextClasses.map((item) => (
              <div className="item-card" key={item._id}>
                <strong>{item.subject}</strong>
                <div className="item-meta">
                  <span className="tag">{item.day}</span>
                  <span className="muted">{item.startTime} - {item.endTime}</span>
                </div>
              </div>
            )) : <div className="empty-state">No classes found for today.</div>}
          </div>
        </div>

        <div className="list-card" style={{ marginTop: '18px' }}>
          <div className="section-head"><h3>Quick Notes</h3></div>
          <div className="empty-state">
            Use the notes page to keep lecture summaries, formulas, and revision points in one place.
          </div>
        </div>

        {isAdmin ? <div className="empty-state" style={{ marginTop: '18px' }}>Admin tools are available in the sidebar.</div> : null}
      </aside>
    </div>
  );
}
