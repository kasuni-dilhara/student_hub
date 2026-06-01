import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { api } from '../lib/api';
import { formatDate } from '../lib/format';

export default function UserManagementPage() {
  const { token } = useAuth();
  const [search, setSearch] = useState('');
  const [users, setUsers] = useState([]);
  const [message, setMessage] = useState('');

  async function loadUsers(query = '') {
    const data = await api.admin.users(token, query ? `?search=${encodeURIComponent(query)}` : '');
    setUsers(data);
  }

  useEffect(() => {
    loadUsers().catch((err) => setMessage(err.message));
  }, [token]);

  async function handleDisable(id) {
    await api.admin.disable(token, id);
    await loadUsers(search);
  }

  async function handleDelete(id) {
    if (!window.confirm('Delete this user permanently?')) return;
    await api.admin.remove(token, id);
    await loadUsers(search);
  }

  async function handleSearch(event) {
    event.preventDefault();
    try {
      setMessage('');
      await loadUsers(search);
    } catch (err) {
      setMessage(err.message);
    }
  }

  return (
    <div className="panel">
      <div className="section-head">
        <div>
          <p className="eyebrow">User Management</p>
          <h2>Search, disable, or remove accounts</h2>
        </div>
      </div>

      <form className="toolbar" onSubmit={handleSearch}>
        <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search users" />
        <button className="button button-secondary" type="submit">Search</button>
      </form>

      {message ? <div className="empty-state">{message}</div> : null}

      <div className="resource-list">
        {users.map((item) => (
          <article className="item-card" key={item._id}>
            <div className="item-top">
              <strong>{item.name}</strong>
              <span className={`tag ${item.isActive ? 'success' : 'danger'}`}>{item.isActive ? 'Active' : 'Disabled'}</span>
              <span className="tag">{item.role}</span>
            </div>
            <div className="item-meta">
              <span className="muted">{item.email}</span>
              <span className="muted">{item.university || 'No university set'}</span>
              <span className="muted">Joined {formatDate(item.createdAt)}</span>
            </div>
            <div className="inline-actions">
              <button className="button button-secondary" type="button" onClick={() => handleDisable(item._id)}>Disable</button>
              <button className="button button-danger" type="button" onClick={() => handleDelete(item._id)}>Delete</button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
