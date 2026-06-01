import CrudPage from '../components/CrudPage';
import { api } from '../lib/api';
import { formatDate } from '../lib/format';

export default function AssignmentsPage() {
  return (
    <CrudPage
      title="Assignment Manager"
      description="Track subject-based assignments"
      listLabel="Assignments"
      searchPlaceholder="Search assignments"
      createButtonLabel="Add Assignment"
      fields={[
        { name: 'subject', label: 'Subject', placeholder: 'Database Systems' },
        { name: 'title', label: 'Assignment Title', placeholder: 'ER Diagram Project' },
        { name: 'dueDate', label: 'Due Date', type: 'date' },
        { name: 'status', label: 'Status', type: 'select', defaultValue: 'pending', options: [
          { value: 'pending', label: 'Pending' },
          { value: 'submitted', label: 'Submitted' },
          { value: 'graded', label: 'Graded' },
        ] },
      ]}
      fetchList={(token, query) => api.assignments.list(token, query)}
      createItem={(token, body) => api.assignments.create(token, body)}
      updateItem={(token, id, body) => api.assignments.update(token, id, body)}
      deleteItem={(token, id) => api.assignments.remove(token, id)}
      renderItem={(item, actions) => (
        <article className="item-card" key={item._id}>
          <div className="item-top">
            <strong>{item.title}</strong>
            <span className="tag">{item.subject}</span>
            <span className={`tag ${item.status === 'submitted' ? 'success' : item.status === 'graded' ? 'warn' : ''}`}>{item.status}</span>
          </div>
          <div className="item-meta">
            <span className="muted">Due {formatDate(item.dueDate)}</span>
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
