import { NavLink } from 'react-router-dom'
import '../styles/main.css'

const navItems = [
  { to: '/',           icon: '🏠', label: 'Dashboard'     },
  { to: '/plan',       icon: '🏋️', label: 'Training Plan' },
  { to: '/coaches',    icon: '👥', label: 'Coaches'       },
  { to: '/community',  icon: '🤝', label: 'Community'     },
  { to: '/onboarding', icon: '⚙️', label: 'Onboarding'   },
]

export default function Sidebar() {
  return (
    <aside style={{
      width: 210, flexShrink: 0,
      background: '#fff',
      borderRight: '1px solid var(--border)',
      display: 'flex', flexDirection: 'column',
      height: '100vh',
    }}>
      {/* Logo */}
      <div style={{ padding: '22px 20px 18px', borderBottom: '1px solid var(--border)' }}>
        <div style={{ fontSize: 20, fontWeight: 700, color: 'var(--brand-dark)' }}>
          Fit<span style={{ color: 'var(--brand)' }}>Connect</span>
        </div>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: '12px 10px' }}>
        <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--text-muted)', padding: '0 10px', marginBottom: 6, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
          Main
        </div>
        {navItems.slice(0, 4).map(item => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            style={({ isActive }) => ({
              display: 'flex', alignItems: 'center', gap: 10,
              padding: '9px 12px', borderRadius: 10, marginBottom: 2,
              fontSize: 13, fontWeight: isActive ? 600 : 400,
              color: isActive ? 'var(--brand-dark)' : 'var(--text-secondary)',
              background: isActive ? 'var(--brand-light)' : 'transparent',
              textDecoration: 'none', transition: 'all 0.15s',
            })}
          >
            <span>{item.icon}</span>
            {item.label}
          </NavLink>
        ))}

        <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--text-muted)', padding: '10px 10px 6px', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
          Account
        </div>
        <NavLink
          to="/onboarding"
          style={({ isActive }) => ({
            display: 'flex', alignItems: 'center', gap: 10,
            padding: '9px 12px', borderRadius: 10,
            fontSize: 13, fontWeight: isActive ? 600 : 400,
            color: isActive ? 'var(--brand-dark)' : 'var(--text-secondary)',
            background: isActive ? 'var(--brand-light)' : 'transparent',
            textDecoration: 'none', transition: 'all 0.15s',
          })}
        >
          <span>⚙️</span> Onboarding
        </NavLink>
      </nav>

      {/* User chip */}
      <div style={{ padding: '12px 10px', borderTop: '1px solid var(--border)' }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 10,
          padding: '8px 12px', borderRadius: 10,
          cursor: 'pointer',
        }}>
          <div className="avatar">AH</div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 600 }}>Amen H.</div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Beginner · Free</div>
          </div>
        </div>
      </div>
    </aside>
  )
}