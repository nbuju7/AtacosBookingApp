import { Link, useLocation } from 'react-router-dom'

export function Layout({ children }) {
  const location = useLocation()

  const navItems = [
    { path: '/user', label: 'User' },
    { path: '/driver', label: 'Driver' },
    { path: '/admin', label: 'Admin' }
  ]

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