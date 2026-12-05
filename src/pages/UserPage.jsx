import { Layout } from '../components/Layout.jsx'

export function UserPage() {
  return (
    <Layout>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '1rem', color: '#1a1a2e' }}>User Section</h2>
        <p style={{ fontSize: '1.125rem', color: '#444' }}>
          Welcome to the User section of the Airport Driver Queue System.
          This area is for passengers to view queue status, book rides, and manage their trips.
        </p>
        <div style={{ marginTop: '2rem', padding: '1.5rem', background: '#f8f9fa', borderRadius: '8px' }}>
          <h3 style={{ marginBottom: '0.5rem' }}>Placeholder Features</h3>
          <ul style={{ listStyle: 'disc', paddingLeft: '1.5rem', color: '#555' }}>
            <li>View current queue position</li>
            <li>Book a new ride</li>
            <li>Track driver location</li>
            <li>View ride history</li>
          </ul>
        </div>
      </div>
    </Layout>
  )
}