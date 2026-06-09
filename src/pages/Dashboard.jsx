// import '../styles/main.css'

// export default function Dashboard() {
//   return (
//     <div>
//       <div className="page-header">
//         <div className="page-title">Good morning, Amen 👋</div>
//         <div className="page-subtitle">Week 3 of your beginner plan · 2 workouts completed this week</div>
//       </div>

//       <div className="stats-grid">
//         <div className="stat-card">
//           <div className="stat-label">Workouts</div>
//           <div className="stat-value">12</div>
//           <div className="stat-change pos">↑ 3 this week</div>
//         </div>
//         <div className="stat-card">
//           <div className="stat-label">Streak</div>
//           <div className="stat-value">5 days</div>
//           <div className="stat-change pos">Personal best</div>
//         </div>
//         <div className="stat-card">
//           <div className="stat-label">Plan progress</div>
//           <div className="stat-value">38%</div>
//           <div className="stat-change">Week 3 / 8</div>
//         </div>
//       </div>

//       <div className="two-col">
//         <div className="card">
//           <div className="card-title">📅 This week</div>
//           {[
//             { day: 'Monday',    focus: 'Upper body · Pull',  status: 'Done',  cls: 'badge-green' },
//             { day: 'Wednesday', focus: 'Lower body · Squat', status: 'Done',  cls: 'badge-green' },
//             { day: 'Friday',    focus: 'Full body · Push',   status: 'Today', cls: 'badge-active' },
//           ].map(w => (
//             <div className="row-item" key={w.day}>
//               <div>
//                 <div style={{ fontWeight: 600, fontSize: 13 }}>{w.day}</div>
//                 <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{w.focus}</div>
//               </div>
//               <span className={`badge ${w.cls}`}>{w.status}</span>
//             </div>
//           ))}
//         </div>

//         <div>
//           <div className="card">
//             <div className="card-title">📊 Weekly goal</div>
//             {[
//               { label: 'Workouts',        val: '2 / 3',    pct: 66 },
//               { label: 'Active minutes',  val: '95 / 150', pct: 63 },
//               { label: 'Calories burned', val: '620 / 900',pct: 69 },
//             ].map(g => (
//               <div key={g.label} style={{ marginBottom: 12 }}>
//                 <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 4 }}>
//                   <span style={{ color: 'var(--text-secondary)' }}>{g.label}</span>
//                   <span style={{ fontWeight: 600 }}>{g.val}</span>
//                 </div>
//                 <div className="progress-wrap">
//                   <div className="progress-fill" style={{ width: `${g.pct}%` }} />
//                 </div>
//               </div>
//             ))}
//           </div>

//           <div className="card">
//             <div className="card-title" style={{ justifyContent: 'space-between' }}>
//               <span>🤖 AI tip of the day</span>
//               <span className="ai-badge">✨ AI</span>
//             </div>
//             <p style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.6 }}>
//               Rest 60–90 sec between sets for muscle endurance. Your Friday session
//               focuses on compound movements — prioritise form over weight.
//             </p>
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }


import '../styles/main.css'
import StatCard from '../components/StatCard'
import WorkoutCard from '../components/WorkoutCard'

export default function Dashboard() {
  return (
    <div>
      <div className="page-header">
        <div className="page-title">Good morning, Amen 👋</div>
        <div className="page-subtitle">Week 3 of your beginner plan · 2 workouts completed this week</div>
      </div>

      {/* Stats row */}
      <div className="stats-grid">
        <StatCard label="Workouts"     value="12"     change="↑ 3 this week"  positive={true} />
        <StatCard label="Streak"       value="5 days" change="Personal best"  positive={true} />
        <StatCard label="Plan progress" value="38%"   change="Week 3 / 8" />
      </div>

      <div className="two-col">
        {/* This week */}
        <div className="card">
          <div className="card-title">📅 This week</div>
          <WorkoutCard day="Monday"    focus="Upper body · Pull"  status="done"  />
          <WorkoutCard day="Wednesday" focus="Lower body · Squat" status="done"  />
          <WorkoutCard day="Friday"    focus="Full body · Push"   status="today" />
        </div>

        <div>
          {/* Weekly goal */}
          <div className="card">
            <div className="card-title">📊 Weekly goal</div>
            {[
              { label: 'Workouts',        val: '2 / 3',    pct: 66 },
              { label: 'Active minutes',  val: '95 / 150', pct: 63 },
              { label: 'Calories burned', val: '620 / 900',pct: 69 },
            ].map(g => (
              <div key={g.label} style={{ marginBottom: 12 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 4 }}>
                  <span style={{ color: 'var(--text-secondary)' }}>{g.label}</span>
                  <span style={{ fontWeight: 600 }}>{g.val}</span>
                </div>
                <div className="progress-wrap">
                  <div className="progress-fill" style={{ width: `${g.pct}%` }} />
                </div>
              </div>
            ))}
          </div>

          {/* AI tip */}
          <div className="card">
            <div className="card-title" style={{ justifyContent: 'space-between' }}>
              <span>🤖 AI tip of the day</span>
              <span className="ai-badge">✨ AI</span>
            </div>
            <p style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.6 }}>
              Rest 60–90 sec between sets for muscle endurance. Your Friday session
              focuses on compound movements — prioritise form over weight.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}