import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export function Layout({ children }) {
  const location = useLocation()
  const navigate = useNavigate()
  const { user, isAuthenticated, logout } = useAuth()

  const allNavItems = [
    { path: '/user', label: 'User', role: 'user' },
    { path: '/driver', label: 'Driver', role: 'driver' },
    { path: '/admin', label: 'Admin', role: 'admin' }
  ]

  const navItems = isAuthenticated && user
    ? allNavItems.filter(item => item.role === user.role)
    : allNavItems

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <header style={{
        background: '#1a1a2e',
        color: 'white',
        padding: '1rem 2rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <h1 style={{ fontSize: '1.5rem', fontWeight: 600 }}>Airport Driver Queue</h1>
        <nav>
          <ul style={{ display: 'flex', gap: '1.5rem', listStyle: 'none' }}>
            {navItems.map(item => (
              <li key={item.path}>
                <Link
                  to={item.path}
                  style={{
                    color: location.pathname === item.path ? '#00d4aa' : 'white',
                    textDecoration: 'none',
                    fontWeight: location.pathname === item.path ? 600 : 400,
                    padding: '0.5rem 0',
                    borderBottom: location.pathname === item.path ? '2px solid #00d4aa' : 'none'
                  }}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            {isAuthenticated && user && (
              <li>
                <button
                  onClick={() => { logout(); navigate('/login') }}
                  style={{
                    background: 'transparent',
                    color: 'white',
                    border: '1px solid white',
                    borderRadius: '4px',
                    padding: '0.5rem 1rem',
                    fontSize: '0.875rem',
                    cursor: 'pointer'
                  }}
                >
                  Logout
                </button>
              </li>
            )}
          </ul>
        </nav>
      </header>
      <main style={{ flex: 1, padding: '2rem' }}>
        {children}
      </main>
      <footer style={{
        background: '#f5f5f5',
        padding: '1rem 2rem',
        textAlign: 'center',
        color: '#666',
        fontSize: '0.875rem'
      }}>
        Airport Driver Queue System
      </footer>
    </div>
  )
}