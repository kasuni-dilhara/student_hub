import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';

function buildInitialState(fields) {
  return fields.reduce((acc, field) => {
    acc[field.name] = field.defaultValue ?? '';
    return acc;
  }, {});
}

function normalizeFormValue(field, value) {
  if (field.type === 'number') {
    if (value === '' || value === null || value === undefined) return '';
    return Number(value);
  }
  return value;
}

function queryString(params) {
  const searchParams = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== '' && value !== null && value !== undefined) {
      searchParams.set(key, value);
    }
  });
  const result = searchParams.toString();
  return result ? `?${result}` : '';
}

export default function CrudPage({
  title,
  description,
  fields,
  listLabel = 'Entries',
  searchPlaceholder = 'Search',
  fetchList,
  createItem,
  updateItem,
  deleteItem,
  renderItem,
  createButtonLabel = 'Create',
  listKey = 'items',
  pageSize = 20,
}) {
  const { token } = useAuth();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [meta, setMeta] = useState({ page: 1, limit: pageSize, total: 0, pages: 0 });
  const [editingId, setEditingId] = useState('');
  const [form, setForm] = useState(() => buildInitialState(fields));

  async function loadData(currentPage = page, currentSearch = search) {
    setLoading(true);
    setError('');
    try {
      const data = await fetchList(token, queryString({ page: currentPage, limit: pageSize, search: currentSearch }));
      const list = Array.isArray(data) ? data : data?.[listKey] || data?.items || [];
      setItems(list);
      setMeta({
        page: data?.page || currentPage,
        limit: data?.limit || pageSize,
        total: data?.total || list.length,
        pages: data?.pages || 1,
      });
    } catch (err) {
      setError(err.message || 'Unable to load data');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData(1, '');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function resetForm() {
    setEditingId('');
    setForm(buildInitialState(fields));
  }

  function handleChange(name, value) {
    setForm((current) => ({ ...current, [name]: value }));
  }

  function startEdit(item) {
    setEditingId(item._id);
    setForm(
      fields.reduce((acc, field) => {
        const value = item[field.name];
        acc[field.name] = field.type === 'date' && value ? String(value).slice(0, 10) : value ?? '';
        return acc;
      }, {})
    );
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSaving(true);
    setError('');

    const payload = fields.reduce((acc, field) => {
      acc[field.name] = normalizeFormValue(field, form[field.name]);
      return acc;
    }, {});

    try {
      if (editingId) {
        await updateItem(token, editingId, payload);
      } else {
        await createItem(token, payload);
      }
      resetForm();
      await loadData(page, search);
    } catch (err) {
      setError(err.message || 'Unable to save item');
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id) {
    if (!window.confirm('Delete this item?')) return;
    setSaving(true);
    setError('');
    try {
      await deleteItem(token, id);
      await loadData(page, search);
    } catch (err) {
      setError(err.message || 'Unable to delete item');
    } finally {
      setSaving(false);
    }
  }

  function handleSearchSubmit(event) {
    event.preventDefault();
    setPage(1);
    loadData(1, search);
  }

  return (
    <div className="resource-card">
      <div className="section-head">
        <div>
          <p className="eyebrow">{title}</p>
          <h2>{description}</h2>
        </div>
        <div className="chip">
          {meta.total} {listLabel.toLowerCase()}
        </div>
      </div>

      <form className="toolbar" onSubmit={handleSearchSubmit}>
        <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder={searchPlaceholder} />
        <button className="button button-secondary" type="submit">
          Search
        </button>
        <button className="button button-ghost" type="button" onClick={() => { setSearch(''); setPage(1); loadData(1, ''); }}>
          Reset
        </button>
      </form>

      <div className="profile-grid">
        <form className="form-card" onSubmit={handleSubmit}>
          <div className="section-head">
            <div>
              <p className="eyebrow">{editingId ? 'Update record' : 'New record'}</p>
              <h3>{editingId ? 'Edit entry' : createButtonLabel}</h3>
            </div>
          </div>

          <div className="form-grid">
            {fields.map((field) => (
              <label className="form-row" key={field.name}>
                <span>{field.label}</span>
                {field.type === 'textarea' ? (
                  <textarea
                    value={form[field.name]}
                    onChange={(event) => handleChange(field.name, event.target.value)}
                    placeholder={field.placeholder}
                  />
                ) : field.type === 'select' ? (
                  <select value={form[field.name]} onChange={(event) => handleChange(field.name, event.target.value)}>
                    {field.options.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                ) : (
                  <input
                    type={field.type || 'text'}
                    value={form[field.name]}
                    onChange={(event) => handleChange(field.name, event.target.value)}
                    placeholder={field.placeholder}
                  />
                )}
              </label>
            ))}

            <div className="action-row">
              <button className="button button-primary" type="submit" disabled={saving}>
                {editingId ? 'Save Changes' : createButtonLabel}
              </button>
              {editingId ? (
                <button className="button button-secondary" type="button" onClick={resetForm}>
                  Cancel
                </button>
              ) : null}
            </div>
          </div>
        </form>

        <div className="list-card">
          <div className="section-head">
            <div>
              <p className="eyebrow">{listLabel}</p>
              <h3>Current records</h3>
            </div>
            <div className="chip">
              Page {meta.page} of {Math.max(meta.pages, 1)}
            </div>
          </div>

          {error ? <div className="empty-state">{error}</div> : null}
          {loading ? <div className="loading-bar" /> : null}

          <div className="resource-list">
            {!loading && items.length === 0 ? <div className="empty-state">No records yet. Create one to get started.</div> : null}
            {!loading
              ? items.map((item) =>
                  renderItem(item, {
                    onEdit: () => startEdit(item),
                    onDelete: () => handleDelete(item._id),
                    saving,
                  })
                )
              : null}
          </div>

          <div className="page-actions" style={{ justifyContent: 'space-between', marginTop: '18px' }}>
            <button className="button button-secondary" type="button" disabled={page <= 1 || loading} onClick={() => { const next = Math.max(1, page - 1); setPage(next); loadData(next, search); }}>
              Previous
            </button>
            <button className="button button-secondary" type="button" disabled={page >= meta.pages || loading} onClick={() => { const next = page + 1; setPage(next); loadData(next, search); }}>
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
