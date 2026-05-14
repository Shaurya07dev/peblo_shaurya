import { getSession } from '@/lib/session';
import { redirect } from 'next/navigation';
import Sidebar from '@/components/Sidebar';

export default async function DashboardLayout({ children }) {
  const session = await getSession();

  if (!session) {
    redirect('/login');
  }

  return (
    <div style={{
      display: 'flex',
      minHeight: '100vh',
      background: 'var(--color-peblo-bg)',
    }}>
      <Sidebar user={{ name: session.name, email: session.email }} />
      <main style={{
        flex: 1,
        padding: '32px 40px',
        overflow: 'auto',
        maxHeight: '100vh',
      }}>
        {children}
      </main>
    </div>
  );
}
