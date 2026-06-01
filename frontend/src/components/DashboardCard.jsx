export default function DashboardCard({ title, value, hint, tone = 'neutral' }) {
  return (
    <div className="stat-card">
      <div className="eyebrow">{title}</div>
      <div className="value">{value}</div>
      <div className={`tag ${tone}`}>{hint}</div>
    </div>
  );
}
