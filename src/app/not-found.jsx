import Link from "next/link";

export default function NotFound() {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      padding: '1rem',
      textAlign: 'center',
      fontFamily: 'system-ui, -apple-system, sans-serif'
    }}>
      <h1 style={{ fontSize: '6rem', fontWeight: 'bold', marginBottom: '1rem', color: '#1f2937' }}>
        404
      </h1>
      <h2 style={{ fontSize: '1.5rem', fontWeight: '600', marginBottom: '1rem', color: '#4b5563' }}>
        Page Not Found
      </h2>
      <p style={{ marginBottom: '2rem', color: '#6b7280' }}>
        Sorry, the page you are looking for does not exist.
      </p>
    <Link href={'/'} className="btn btn-error text-white">Go To Home</Link>
    </div>
  );
}