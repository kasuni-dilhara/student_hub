import CrudPage from '../components/CrudPage';
import { api } from '../lib/api';

const dayOrder = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

export default function TimetablePage() {
  return (
    <CrudPage
      title="Timetable Manager"
      description="Organize classes and weekly schedules"
      listLabel="Classes"
      searchPlaceholder="Search timetable"
      createButtonLabel="Add Class"
      fields={[
        { name: 'subject', label: 'Subject', placeholder: 'OOP' },
        { name: 'day', label: 'Day', type: 'select', defaultValue: 'Monday', options: dayOrder.map((day) => ({ value: day, label: day })) },
        { name: 'startTime', label: 'Start Time', placeholder: '09:00' },
        { name: 'endTime', label: 'End Time', placeholder: '11:00' },
      ]}
      fetchList={(token, query) => api.timetable.list(token, query)}
      createItem={(token, body) => api.timetable.create(token, body)}
      updateItem={(token, id, body) => api.timetable.update(token, id, body)}
      deleteItem={(token, id) => api.timetable.remove(token, id)}
      renderItem={(item, actions) => (
        <article className="item-card" key={item._id}>
          <div className="item-top">
            <strong>{item.subject}</strong>
            <span className="tag">{item.day}</span>
          </div>
          <div className="item-meta">
            <span className="muted">{item.startTime} - {item.endTime}</span>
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
