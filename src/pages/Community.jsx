import '../styles/main.css'

const groups = [
  { icon: '🏃', name: 'Berlin Morning Runners',  members: 142, schedule: 'Tue & Thu 7am',  joined: false },
  { icon: '🏋️', name: 'BHT Fitness Beginners',   members: 38,  schedule: 'Mon, Wed, Fri',   joined: true  },
  { icon: '🚴', name: 'Kreuzberg Cyclists',       members: 215, schedule: 'Weekend rides',   joined: false },
]

const feed = [
  { user: 'Moetez C.', time: '2h ago', text: 'Anyone joining Friday\'s session at 6pm? 💪' },
  { user: 'You',        time: '1h ago', text: 'I\'ll be there! See you at the gym.' },
]

export default function Community() {
  return (
    <div>
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <div className="page-title">Community Groups</div>
          <div className="page-subtitle">Train together · Stay motivated</div>
        </div>
        <button className="btn btn-primary btn-sm">+ New group</button>
      </div>

      <div className="card">
        <div className="card-title">📍 Near you — Berlin</div>
        {groups.map(g => (
          <div className="row-item" key={g.name}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{
                width: 38, height: 38, borderRadius: 10,
                background: 'var(--brand-light)', display: 'flex',
                alignItems: 'center', justifyContent: 'center', fontSize: 18,
              }}>{g.icon}</div>
              <div>
                <div style={{ fontWeight: 600, fontSize: 13 }}>{g.name}</div>
                <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{g.members} members · {g.schedule}</div>
              </div>
            </div>
            <button className={`btn btn-sm ${g.joined ? 'btn-primary' : ''}`}>
              {g.joined ? 'Joined ✓' : 'Join'}
            </button>
          </div>
        ))}
      </div>

      <div className="card">
        <div className="card-title">💬 BHT Fitness Beginners — feed</div>
        {feed.map((f, i) => (
          <div key={i} style={{ padding: '10px 0', borderBottom: i < feed.length - 1 ? '1px solid #f3f4f6' : 'none' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontWeight: 600, fontSize: 13 }}>{f.user}</span>
              <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{f.time}</span>
            </div>
            <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 3 }}>{f.text}</div>
          </div>
        ))}
        <div style={{ marginTop: 12, display: 'flex', gap: 8 }}>
          <input className="input" placeholder="Write a message..." style={{ flex: 1 }} />
          <button className="btn btn-primary btn-sm">Send</button>
        </div>
      </div>
    </div>
  )
}