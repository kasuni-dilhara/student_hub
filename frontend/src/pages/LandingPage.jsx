import { Link } from 'react-router-dom';

const highlights = [
  'Tasks, assignments, notes, timetable, and GPA in one workspace',
  'Fast login for students with admin visibility built in',
  'Search, pagination, and clean card-based management screens',
];

export default function LandingPage() {
  return (
    <div className="page-wrap">
      <div className="hero-card">
        <section className="hero-copy">
          <div className="brand-row">
            <div className="brand-mark">SH</div>
            <div>
              <div className="eyebrow">Student Productivity Hub</div>
              <strong>Academic control in one polished workspace.</strong>
            </div>
          </div>

          <h1>Manage university life without the chaos.</h1>
          <p className="lead">
            Student Productivity Hub brings together tasks, assignments, notes, timetable, GPA, calendar, and profile tools
            in a single app designed for students who need structure and speed.
          </p>

          <div className="page-actions" style={{ marginTop: '24px' }}>
            <Link className="button button-primary" to="/register">
              Get Started
            </Link>
            <Link className="button button-secondary" to="/login">
              Login
            </Link>
          </div>

          <div className="bullet-list" style={{ marginTop: '32px' }}>
            {highlights.map((item) => (
              <div className="item-card" key={item}>
                <div className="tag success">Built for students</div>
                <strong>{item}</strong>
              </div>
            ))}
          </div>
        </section>

        <aside className="hero-side">
          <div className="notice-card">
            <div className="eyebrow">What you get</div>
            <h2>A ready-made student dashboard</h2>
            <p className="lead">
              The backend already supports authentication, dashboards, modules, admin tools, and GPA tracking. This frontend
              turns that API into a usable product.
            </p>
          </div>

          <div className="stack-list" style={{ marginTop: '18px' }}>
            {['Dashboard', 'Tasks', 'Assignments', 'Notes', 'Timetable', 'GPA', 'Calendar', 'Profile', 'Admin'].map((item) => (
              <div className="item-card" key={item}>
                <div className="tag">Page</div>
                <strong>{item}</strong>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}
