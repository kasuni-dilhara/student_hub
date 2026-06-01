import CrudPage from '../components/CrudPage';
import { api } from '../lib/api';

export default function NotesPage() {
  return (
    <CrudPage
      title="Notes Manager"
      description="Capture study notes and subject summaries"
      listLabel="Notes"
      searchPlaceholder="Search notes"
      createButtonLabel="Add Note"
      fields={[
        { name: 'title', label: 'Note Title', placeholder: 'REST API Authentication' },
        { name: 'subject', label: 'Subject', placeholder: 'Web Development' },
        { name: 'content', label: 'Content', type: 'textarea', placeholder: 'JWT uses tokens...' },
      ]}
      fetchList={(token, query) => api.notes.list(token, query)}
      createItem={(token, body) => api.notes.create(token, body)}
      updateItem={(token, id, body) => api.notes.update(token, id, body)}
      deleteItem={(token, id) => api.notes.remove(token, id)}
      renderItem={(item, actions) => (
        <article className="item-card" key={item._id}>
          <div className="item-top">
            <strong>{item.title}</strong>
            <span className="tag">{item.subject || 'General'}</span>
          </div>
          <p className="muted" style={{ lineHeight: 1.6, whiteSpace: 'pre-wrap' }}>{item.content}</p>
          <div className="inline-actions">
            <button className="button button-secondary" type="button" onClick={actions.onEdit}>Edit</button>
            <button className="button button-danger" type="button" onClick={actions.onDelete}>Delete</button>
          </div>
        </article>
      )}
    />
  );
}
