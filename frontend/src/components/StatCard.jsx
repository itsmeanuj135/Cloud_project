export default function StatCard({ label, value, hint }) {
  return <article className="stat-card">
    <p className="muted">{label}</p>
    <h2>{value}</h2>
    <small className="muted">{hint}</small>
  </article>
}
