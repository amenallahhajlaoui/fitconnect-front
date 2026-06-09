// import { useState } from 'react'
// import '../styles/main.css'

// const coaches = [
//   { initials: 'SR', name: 'Sarah R.',  spec: 'Strength',    location: 'Berlin Mitte',     rating: '4.9', sessions: 87,  tags: ['strength'] },
//   { initials: 'MK', name: 'Mike K.',   spec: 'Cardio + HIIT', location: 'Prenzlauer Berg', rating: '4.7', sessions: 54,  tags: ['cardio'] },
//   { initials: 'LN', name: 'Leila N.',  spec: 'Yoga + Mobility', location: 'Online',        rating: '5.0', sessions: 120, tags: ['yoga'] },
//   { initials: 'JP', name: 'Jonas P.',  spec: 'Nutrition',    location: 'Online',           rating: '4.6', sessions: 41,  tags: ['nutrition'] },
// ]

// const filters = ['All', 'Strength', 'Cardio', 'Yoga', 'Nutrition']

// export default function Coaches() {
//   const [active, setActive] = useState('All')

//   const filtered = coaches.filter(c =>
//     active === 'All' || c.tags.includes(active.toLowerCase())
//   )

//   return (
//     <div>
//       <div className="page-header">
//         <div className="page-title">Find a Coach</div>
//         <div className="page-subtitle">Book a session with a certified trainer</div>
//       </div>

//       <div style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
//         {filters.map(f => (
//           <span
//             key={f}
//             className={`tag ${active === f ? 'active' : ''}`}
//             onClick={() => setActive(f)}
//           >
//             {f}
//           </span>
//         ))}
//       </div>

//       <div className="card">
//         {filtered.map(c => (
//           <div className="row-item" key={c.name}>
//             <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
//               <div className="avatar avatar-lg">{c.initials}</div>
//               <div>
//                 <div style={{ fontWeight: 600, fontSize: 14 }}>{c.name}</div>
//                 <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{c.spec} · {c.location}</div>
//                 <div style={{ fontSize: 12, color: '#d97706', marginTop: 2 }}>
//                   ★ {c.rating} · {c.sessions} sessions
//                 </div>
//               </div>
//             </div>
//             <button className="btn btn-primary btn-sm">Book</button>
//           </div>
//         ))}
//       </div>
//     </div>
//   )
// }

import { useState } from 'react'
import '../styles/main.css'
import CoachCard from '../components/CoachCard'

const coaches = [
  { initials: 'SR', name: 'Sarah R.',  spec: 'Strength',      location: 'Berlin Mitte',    rating: '4.9', sessions: 87,  tags: ['strength']  },
  { initials: 'MK', name: 'Mike K.',   spec: 'Cardio + HIIT', location: 'Prenzlauer Berg', rating: '4.7', sessions: 54,  tags: ['cardio']    },
  { initials: 'LN', name: 'Leila N.',  spec: 'Yoga + Mobility', location: 'Online',         rating: '5.0', sessions: 120, tags: ['yoga']      },
  { initials: 'JP', name: 'Jonas P.',  spec: 'Nutrition',     location: 'Online',           rating: '4.6', sessions: 41,  tags: ['nutrition'] },
]

const filters = ['All', 'Strength', 'Cardio', 'Yoga', 'Nutrition']

export default function Coaches() {
  const [active, setActive] = useState('All')

  const filtered = coaches.filter(c =>
    active === 'All' || c.tags.includes(active.toLowerCase())
  )

  return (
    <div>
      <div className="page-header">
        <div className="page-title">Find a Coach</div>
        <div className="page-subtitle">Book a session with a certified trainer</div>
      </div>

      <div style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
        {filters.map(f => (
          <span key={f} className={`tag ${active === f ? 'active' : ''}`} onClick={() => setActive(f)}>
            {f}
          </span>
        ))}
      </div>

      <div className="card">
        {filtered.map(c => (
          <CoachCard
            key={c.name}
            {...c}
            onBook={() => alert(`Booking request sent to ${c.name}!`)}
          />
        ))}
      </div>
    </div>
  )
}