import CrudPage from '../components/CrudPage';
import { api } from '../lib/api';
import { formatDate } from '../lib/format';

export default function TasksPage() {
  return (
    <CrudPage
      title="Task Manager"
      description="Plan your day with tasks"
      listLabel="Tasks"
      searchPlaceholder="Search tasks"
      createButtonLabel="Add Task"
      fields={[
        { name: 'title', label: 'Title', placeholder: 'Finish Java project' },
        { name: 'priority', label: 'Priority', type: 'select', defaultValue: 'medium', options: [
          { value: 'low', label: 'Low' },
          { value: 'medium', label: 'Medium' },
          { value: 'high', label: 'High' },
        ] },
        { name: 'dueDate', label: 'Due Date', type: 'date' },
        { name: 'status', label: 'Status', type: 'select', defaultValue: 'pending', options: [
          { value: 'pending', label: 'Pending' },
          { value: 'in-progress', label: 'In Progress' },
          { value: 'completed', label: 'Completed' },
        ] },
      ]}
      fetchList={(token, query) => api.tasks.list(token, query)}
      createItem={(token, body) => api.tasks.create(token, body)}
      updateItem={(token, id, body) => api.tasks.update(token, id, body)}
      deleteItem={(token, id) => api.tasks.remove(token, id)}
      renderItem={(item, actions) => (
        <article className="item-card" key={item._id}>
          <div className="item-top">
            <strong>{item.title}</strong>
            <span className={`tag ${item.priority === 'high' ? 'danger' : item.priority === 'medium' ? 'warn' : ''}`}>
              {item.priority}
            </span>
            <span className={`tag ${item.status === 'completed' ? 'success' : ''}`}>{item.status}</span>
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
