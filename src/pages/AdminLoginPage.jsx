export function AdminLoginPage() {
  return (
    <div style={{ maxWidth: '400px', margin: '4rem auto', padding: '2rem', background: '#f8f9fa', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
      <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem', color: '#1a1a2e', textAlign: 'center' }}>Admin Login</h2>
      <p style={{ color: '#666', textAlign: 'center', marginBottom: '2rem' }}>
        Enter your credentials to access the admin panel
      </p>
      <form style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <div>
          <label htmlFor="username" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Username</label>
          <input
            type="text"
            id="username"
            name="username"
            placeholder="Admin username"
            style={{
              width: '100%',
              padding: '0.75rem',
              border: '1px solid #ddd',
              borderRadius: '4px',
              fontSize: '1rem'
            }}
          />
        </div>
        <div>
          <label htmlFor="password" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Password</label>
          <input
            type="password"
            id="password"
            name="password"
            placeholder="Password"
            style={{
              width: '100%',
              padding: '0.75rem',
              border: '1px solid #ddd',
              borderRadius: '4px',
              fontSize: '1rem'
            }}
          />
        </div>
        <button
          type="submit"
          style={{
            padding: '0.75rem',
            background: '#1a1a2e',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            fontSize: '1rem',
            fontWeight: 600,
            cursor: 'pointer'
          }}
        >
          Sign In
        </button>
      </form>
      <p style={{ marginTop: '1.5rem', textAlign: 'center', color: '#888', fontSize: '0.875rem' }}>
        Demo placeholder — no real authentication implemented
      </p>
    </div>
  )
}