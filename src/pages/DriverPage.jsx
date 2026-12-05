import { Layout } from '../components/Layout.jsx'

export function DriverPage() {
  return (
    <Layout>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '1rem', color: '#1a1a2e' }}>Driver Section</h2>
        <p style={{ fontSize: '1.125rem', color: '#444' }}>
          Welcome to the Driver section of the Airport Driver Queue System.
          This area is for drivers to manage their queue position, accept rides, and track earnings.
        </p>
        <div style={{ marginTop: '2rem', padding: '1.5rem', background: '#f8f9fa', borderRadius: '8px' }}>
          <h3 style={{ marginBottom: '0.5rem' }}>Placeholder Features</h3>
          <ul style={{ listStyle: 'disc', paddingLeft: '1.5rem', color: '#555' }}>
            <li>Join/leave the driver queue</li>
            <li>View current queue position</li>
            <li>Accept/reject ride requests</li>
            <li>Track daily earnings</li>
          </ul>
        </div>
      </div>
    </Layout>
  )
}