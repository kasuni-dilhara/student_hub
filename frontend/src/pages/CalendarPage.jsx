import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { api } from '../lib/api';
import { formatDate } from '../lib/format';

const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

function buildMonthGrid(date) {
  const start = new Date(date.getFullYear(), date.getMonth(), 1);
  const end = new Date(date.getFullYear(), date.getMonth() + 1, 0);
  const cells = [];
  for (let i = 0; i < start.getDay(); i += 1) cells.push(null);
  for (let day = 1; day <= end.getDate(); day += 1) cells.push(new Date(date.getFullYear(), date.getMonth(), day));
  return cells;
}

export default function CalendarPage() {
  const { token } = useAuth();
  const [dashboard, setDashboard] = useState(null);

  useEffect(() => {
    api.dashboard.get(token).then(setDashboard).catch(() => setDashboard(null));
  }, [token]);

  const grid = buildMonthGrid(new Date());
  const events = [
    ...(dashboard?.upcomingTasks || []).map((item) => ({ label: item.title, date: item.dueDate, tone: 'warn' })),
    ...(dashboard?.upcomingAssignments || []).map((item) => ({ label: item.title, date: item.dueDate, tone: 'success' })),
  ];

  return (
    <div className="panel">
      <div className="section-head">
        <div>
          <p className="eyebrow">Calendar</p>
          <h2>Visualize upcoming deadlines</h2>
        </div>
        <div className="chip">Monthly overview</div>
      </div>

      <div className="calendar-grid" style={{ marginBottom: '12px' }}>
        {days.map((day) => <div className="muted" key={day}>{day}</div>)}
      </div>

      <div className="calendar-grid">
        {grid.map((date, index) => {
          const todayLabel = date ? date.getDate() : '';
          const matchingEvents = date
            ? events.filter((event) => event.date && new Date(event.date).toDateString() === date.toDateString())
            : [];
          return (
            <div className="calendar-day" key={`${todayLabel}-${index}`}>
              <strong>{todayLabel}</strong>
              {matchingEvents.slice(0, 3).map((event) => (
                <div className={`calendar-event ${event.tone}`} key={`${event.label}-${event.date}`}>
                  {event.label}
                </div>
              ))}
            </div>
          );
        })}
      </div>

      <div className="profile-grid" style={{ marginTop: '18px' }}>
        <div className="list-card">
          <div className="section-head"><h3>Upcoming Work</h3></div>
          <div className="resource-list">
            {events.length ? events.map((event) => (
              <div className="item-card" key={`${event.label}-${event.date}`}>
                <strong>{event.label}</strong>
                <div className="item-meta">
                  <span className="tag">Deadline</span>
                  <span className="muted">{formatDate(event.date)}</span>
                </div>
              </div>
            )) : <div className="empty-state">No upcoming items yet.</div>}
          </div>
        </div>

        <div className="notice-card">
          <div className="eyebrow">Notifications</div>
          <h3>Future-ready section</h3>
          <p className="muted">
            This area is prepared for in-app notifications and email alerts when you decide to add that backend feature.
          </p>
          <div className="empty-state">Task due in 3 hours. Assignment due tomorrow.</div>
        </div>
      </div>
    </div>
  );
}
