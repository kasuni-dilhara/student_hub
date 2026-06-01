import CrudPage from '../components/CrudPage';
import { api } from '../lib/api';
import { formatDate } from '../lib/format';

export default function GpaPage() {
  return (
    <CrudPage
      title="GPA Calculator"
      description="Track grades and calculate your running GPA"
      listLabel="Records"
      searchPlaceholder="Search GPA records"
      createButtonLabel="Add GPA Record"
      fields={[
        { name: 'subject', label: 'Subject', placeholder: 'Database Systems' },
        { name: 'credits', label: 'Credits', type: 'number', placeholder: '3' },
        { name: 'grade', label: 'Grade', placeholder: 'A' },
      ]}
      fetchList={(token, query) => api.gpa.list(token, query)}
      createItem={(token, body) => api.gpa.create(token, body)}
      updateItem={(token, id, body) => api.gpa.update(token, id, body)}
      deleteItem={(token, id) => api.gpa.remove(token, id)}
      renderItem={(item, actions) => (
        <article className="item-card" key={item._id}>
          <div className="item-top">
            <strong>{item.subject}</strong>
            <span className="tag">{item.grade}</span>
          </div>
          <div className="item-meta">
            <span className="muted">Credits: {item.credits}</span>
            <span className="muted">Recorded {formatDate(item.createdAt)}</span>
          </div>
          <div className="inline-actions">
            <button className="button button-secondary" type="button" onClick={actions.onEdit}>Edit</button>
            <button className="button button-danger" type="button" onClick={actions.onDelete}>Delete</button>
          </div>
        </article>
      )}
    />
  );
}
