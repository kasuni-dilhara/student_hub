import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const navItems = [
  { to: '/app/dashboard', label: 'Dashboard' },
  { to: '/app/tasks', label: 'Tasks' },
  { to: '/app/assignments', label: 'Assignments' },
  { to: '/app/notes', label: 'Notes' },
  { to: '/app/timetable', label: 'Timetable' },
  { to: '/app/gpa', label: 'GPA' },
  { to: '/app/calendar', label: 'Calendar' },
  { to: '/app/profile', label: 'Profile' },
];

export default function Layout() {
  const { user, isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() {
    logout();
    navigate('/');
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <Link to="/app/dashboard" className="brand">
          <span className="brand-mark">SH</span>
          <span>
            <strong>Student Hub</strong>
            <small>One place for student life</small>
          </span>
        </Link>

        <nav className="nav-list">
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              {item.label}
            </NavLink>
          ))}
          {isAdmin ? (
            <>
              <div className="nav-divider" />
              <NavLink to="/app/admin" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                Admin Dashboard
              </NavLink>
              <NavLink to="/app/admin/users" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                User Management
              </NavLink>
            </>
          ) : null}
        </nav>

        <div className="sidebar-footer">
          <div>
            <div className="muted">Signed in as</div>
            <strong>{user?.name || 'Student'}</strong>
            <div className="muted">{user?.role || 'student'}</div>
          </div>
          <button className="button button-secondary" onClick={handleLogout} type="button">
            Logout
          </button>
        </div>
      </aside>

      <main className="workspace">
        <header className="topbar">
          <div>
            <p className="eyebrow">Student Productivity Hub</p>
            <h1>Manage your academic day from one dashboard</h1>
          </div>
          <div className="topbar-chip">{isAdmin ? 'Admin Access' : 'Student Access'}</div>
        </header>

        <Outlet />
      </main>
    </div>
  );
}
