import '../styles/main.css'

const exercises = [
  { name: 'Pull-ups (assisted)', detail: '3 × 8 reps' },
  { name: 'Dumbbell rows',       detail: '3 × 10 reps each side' },
  { name: 'Face pulls',          detail: '3 × 12 reps' },
  { name: 'Bicep curls',         detail: '3 × 10 reps' },
  { name: 'Dead hangs',          detail: '3 × 20 sec hold' },
]

const weeks = Array.from({ length: 8 }, (_, i) => i + 1)

export default function TrainingPlan() {
  return (
    <div>
      <div className="page-header" style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
        <div>
          <div className="page-title">Your Training Plan</div>
          <div className="page-subtitle">AI-generated · Beginner · 3 days/week · 8 weeks</div>
        </div>
        <span className="ai-badge">✨ AI-powered</span>
      </div>

      <div className="card">
        <div className="card-title" style={{ justifyContent: 'space-between' }}>
          <span>💪 Week 3 — Upper Body Pull</span>
          <span className="badge badge-active">Today · Friday</span>
        </div>
        {exercises.map((ex, i) => (
          <div className="exercise-row" key={i}>
            <div className="ex-num">{i + 1}</div>
            <div style={{ flex: 1, fontWeight: 600, fontSize: 13 }}>{ex.name}</div>
            <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{ex.detail}</div>
          </div>
        ))}
        <div style={{ display: 'flex', gap: 10, marginTop: 16 }}>
          <button className="btn btn-primary btn-sm">▶ Start workout</button>
          <button className="btn btn-sm">↺ Regenerate</button>
        </div>
      </div>

      <div className="card">
        <div className="card-title">📋 Full 8-week plan</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8 }}>
          {weeks.map(w => (
            <div key={w} style={{
              padding: '10px 8px', borderRadius: 10, textAlign: 'center',
              fontSize: 12, fontWeight: 600,
              background: w < 3 ? 'var(--brand-light)' : w === 3 ? 'var(--brand)' : '#f3f4f6',
              color: w < 3 ? 'var(--brand-dark)' : w === 3 ? '#fff' : 'var(--text-muted)',
              border: w === 3 ? '2px solid var(--brand)' : '1px solid transparent',
            }}>
              Week {w}<br />
              <span style={{ fontWeight: 400, fontSize: 11 }}>
                {w < 3 ? 'Done' : w === 3 ? 'Active' : 'Locked'}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}