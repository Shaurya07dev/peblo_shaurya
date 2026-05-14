export default function AuthLayout({ children }) {
  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'var(--color-peblo-bg)',
      padding: 20,
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Decorative background pebbles */}
      <div style={{
        position: 'absolute', top: '10%', left: '5%',
        width: 120, height: 120,
        borderRadius: 'var(--radius-peblo-blob)',
        background: 'var(--color-peblo-mint)',
        opacity: 0.15,
      }} />
      <div style={{
        position: 'absolute', bottom: '15%', right: '8%',
        width: 180, height: 180,
        borderRadius: '60% 40% 50% 50% / 40% 60% 40% 60%',
        background: 'var(--color-peblo-peach)',
        opacity: 0.12,
      }} />
      <div style={{
        position: 'absolute', top: '50%', right: '15%',
        width: 80, height: 80,
        borderRadius: '50%',
        background: 'var(--color-peblo-sunny)',
        opacity: 0.1,
      }} />

      {children}
    </div>
  );
}
