import { Layout } from '../components/Layout.jsx'

export function AdminPage() {
  return (
    <Layout>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '1rem', color: '#1a1a2e' }}>Admin Section</h2>
        <p style={{ fontSize: '1.125rem', color: '#444' }}>
          Welcome to the Admin section of the Airport Driver Queue System.
          This area is for administrators to monitor the queue, manage drivers, and view system analytics.
        </p>
        <div style={{ marginTop: '2rem', padding: '1.5rem', background: '#f8f9fa', borderRadius: '8px' }}>
          <h3 style={{ marginBottom: '0.5rem' }}>Placeholder Features</h3>
          <ul style={{ listStyle: 'disc', paddingLeft: '1.5rem', color: '#555' }}>
            <li>Monitor real-time queue status</li>
            <li>Manage driver accounts</li>
            <li>View system analytics</li>
            <li>Configure queue parameters</li>
          </ul>
        </div>
      </div>
    </Layout>
  )
}