import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    university: '',
    degree: '',
    year: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setError('');
    try {
      await register({ ...form, year: form.year ? Number(form.year) : null });
      navigate('/app/dashboard');
    } catch (err) {
      setError(err.message || 'Unable to register');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="page-wrap">
      <div className="auth-card" style={{ width: 'min(720px, 100%)' }}>
        <p className="eyebrow">Create account</p>
        <h2>Register for the student workspace</h2>
        <p className="muted" style={{ margin: '10px 0 22px' }}>
          Fill in the details your backend expects, then continue into the dashboard.
        </p>

        <form className="form-grid" onSubmit={handleSubmit}>
          <div className="profile-grid">
            <label className="form-row">
              <span>Full Name</span>
              <input value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} />
            </label>
            <label className="form-row">
              <span>Email</span>
              <input type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} />
            </label>
          </div>
          <div className="profile-grid">
            <label className="form-row">
              <span>Password</span>
              <input type="password" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} />
            </label>
            <label className="form-row">
              <span>Academic Year</span>
              <input type="number" min="1" max="10" value={form.year} onChange={(event) => setForm({ ...form, year: event.target.value })} />
            </label>
          </div>
          <div className="profile-grid">
            <label className="form-row">
              <span>University</span>
              <input value={form.university} onChange={(event) => setForm({ ...form, university: event.target.value })} />
            </label>
            <label className="form-row">
              <span>Degree Program</span>
              <input value={form.degree} onChange={(event) => setForm({ ...form, degree: event.target.value })} />
            </label>
          </div>

          {error ? <div className="empty-state">{error}</div> : null}

          <button className="button button-primary" type="submit" disabled={loading}>
            {loading ? 'Creating account...' : 'Register'}
          </button>
        </form>

        <div className="auth-links" style={{ marginTop: '18px' }}>
          <span className="muted">Already have an account?</span>
          <Link to="/login">Login</Link>
        </div>
      </div>
    </div>
  );
}
