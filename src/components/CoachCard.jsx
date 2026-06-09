import '../styles/main.css'

/**
 * CoachCard — coach profile row with book button
 * Props:
 *   initials  {string}  — e.g. "SR"
 *   name      {string}  — e.g. "Sarah R."
 *   spec      {string}  — e.g. "Strength"
 *   location  {string}  — e.g. "Berlin Mitte"
 *   rating    {string}  — e.g. "4.9"
 *   sessions  {number}  — e.g. 87
 *   onBook    {function} — callback when Book is clicked
 */
export default function CoachCard({ initials, name, spec, location, rating, sessions, onBook }) {
  return (
    <div className="row-item">
      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
        <div className="avatar avatar-lg">{initials}</div>
        <div>
          <div style={{ fontWeight: 600, fontSize: 14 }}>{name}</div>
          <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
            {spec} · {location}
          </div>
          <div style={{ fontSize: 12, color: '#d97706', marginTop: 2 }}>
            ★ {rating} · {sessions} sessions
          </div>
        </div>
      </div>
      <button className="btn btn-primary btn-sm" onClick={onBook}>
        Book
      </button>
    </div>
  )
}