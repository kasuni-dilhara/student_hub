import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { api } from '../lib/api';

export default function ProfilePage() {
  const { token, user, setUser } = useAuth();
  const [profile, setProfile] = useState(null);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [passwordForm, setPasswordForm] = useState({ currentPassword: '', newPassword: '' });

  useEffect(() => {
    api.profile.get(token).then((data) => { setProfile(data); setLoading(false); }).catch((err) => { setMessage(err.message); setLoading(false); });
  }, [token]);

  async function handleProfileSubmit(event) {
    event.preventDefault();
    setSaving(true);
    setMessage('');
    try {
      const updated = await api.profile.update(token, profile);
      setUser(updated);
      setMessage('Profile updated successfully');
    } catch (err) {
      setMessage(err.message || 'Unable to update profile');
    } finally {
      setSaving(false);
    }
  }

  async function handlePasswordSubmit(event) {
    event.preventDefault();
    setSaving(true);
    setMessage('');
    try {
      await api.profile.password(token, passwordForm);
      setPasswordForm({ currentPassword: '', newPassword: '' });
      setMessage('Password updated successfully');
    } catch (err) {
      setMessage(err.message || 'Unable to update password');
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <div className="loading-bar" />;

  return (
    <div className="profile-grid">
      <form className="form-card" onSubmit={handleProfileSubmit}>
        <div className="section-head"><h2>Profile</h2></div>
        <div className="form-grid">
          <label className="form-row"><span>Name</span><input value={profile?.name || ''} onChange={(event) => setProfile({ ...profile, name: event.target.value })} /></label>
          <label className="form-row"><span>Email</span><input value={profile?.email || ''} disabled /></label>
          <label className="form-row"><span>University</span><input value={profile?.university || ''} onChange={(event) => setProfile({ ...profile, university: event.target.value })} /></label>
          <label className="form-row"><span>Degree Program</span><input value={profile?.degree || ''} onChange={(event) => setProfile({ ...profile, degree: event.target.value })} /></label>
          <label className="form-row"><span>Academic Year</span><input type="number" value={profile?.year ?? ''} onChange={(event) => setProfile({ ...profile, year: event.target.value ? Number(event.target.value) : null })} /></label>
          <button className="button button-primary" type="submit" disabled={saving}>Save Profile</button>
        </div>
      </form>

      <div className="list-card">
        <div className="section-head"><h2>Security</h2></div>
        <form className="form-grid" onSubmit={handlePasswordSubmit}>
          <label className="form-row"><span>Current Password</span><input type="password" value={passwordForm.currentPassword} onChange={(event) => setPasswordForm({ ...passwordForm, currentPassword: event.target.value })} /></label>
          <label className="form-row"><span>New Password</span><input type="password" value={passwordForm.newPassword} onChange={(event) => setPasswordForm({ ...passwordForm, newPassword: event.target.value })} /></label>
          <button className="button button-secondary" type="submit" disabled={saving}>Change Password</button>
        </form>
        <div className="empty-state" style={{ marginTop: '16px' }}>{message || 'Profile and password changes use the backend profile API.'}</div>
      </div>
    </div>
  );
}
