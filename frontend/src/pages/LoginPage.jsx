import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setError('');
    try {
      await login(form.email, form.password);
      navigate('/app/dashboard');
    } catch (err) {
      setError(err.message || 'Unable to login');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="page-wrap">
      <div className="auth-card">
        <p className="eyebrow">Welcome back</p>
        <h2>Login to your student workspace</h2>
        <p className="muted" style={{ margin: '10px 0 22px' }}>
          Use the account you created in the backend API.
        </p>

        <form className="form-grid" onSubmit={handleSubmit}>
          <label className="form-row">
            <span>Email</span>
            <input type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} />
          </label>
          <label className="form-row">
            <span>Password</span>
            <input type="password" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} />
          </label>

          {error ? <div className="empty-state">{error}</div> : null}

          <button className="button button-primary" type="submit" disabled={loading}>
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <div className="auth-links" style={{ marginTop: '18px' }}>
          <span className="muted">No account yet?</span>
          <Link to="/register">Create one</Link>
        </div>
      </div>
    </div>
  );
}
