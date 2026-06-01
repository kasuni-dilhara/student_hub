export function formatDate(value) {
  if (!value) return 'No date';
  const date = new Date(value);
  return date.toLocaleDateString([], { year: 'numeric', month: 'short', day: 'numeric' });
}

export function formatDateTime(value) {
  if (!value) return 'No time';
  const date = new Date(value);
  return date.toLocaleString([], { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });
}

export function formatTime(value) {
  if (!value) return '';
  return value;
}
