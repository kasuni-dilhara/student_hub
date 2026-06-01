import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="page-wrap">
      <div className="auth-card">
        <p className="eyebrow">404</p>
        <h2>Page not found</h2>
        <p className="muted" style={{ margin: '10px 0 22px' }}>
          The route you requested does not exist in the student workspace.
        </p>
        <Link className="button button-primary" to="/">
          Go Home
        </Link>
      </div>
    </div>
  );
}
