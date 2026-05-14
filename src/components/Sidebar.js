'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';

export default function Sidebar({ user }) {
  const router = useRouter();
  const pathname = usePathname();
  const [loggingOut, setLoggingOut] = useState(false);

  async function handleLogout() {
    setLoggingOut(true);
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/login');
    router.refresh();
  }

  const navItems = [
    { href: '/dashboard', icon: '📝', label: 'Notes' },
    { href: '/dashboard/insights', icon: '📊', label: 'Insights' },
  ];

  return (
    <aside style={{
      width: 260,
      minHeight: '100vh',
      background: 'var(--color-peblo-surface)',
      borderRight: '1px solid var(--color-peblo-border)',
      display: 'flex',
      flexDirection: 'column',
      padding: '24px 16px',
      flexShrink: 0,
    }}>
      {/* Logo */}
      <Link href="/dashboard" style={{ textDecoration: 'none', marginBottom: 32 }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          padding: '4px 8px',
        }}>
          <div style={{
            width: 32, height: 32,
            borderRadius: 'var(--radius-peblo-blob)',
            background: 'linear-gradient(135deg, var(--color-peblo-purple), var(--color-peblo-purple-light))',
            flexShrink: 0,
          }} />
          <span style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 22,
            fontWeight: 700,
            color: 'var(--color-peblo-purple)',
          }}>
            Peblo
          </span>
        </div>
      </Link>

      {/* Navigation */}
      <nav style={{ flex: 1 }}>
        {navItems.map((item) => {
          const isActive = pathname === item.href || 
            (item.href === '/dashboard' && pathname === '/dashboard');
          
          return (
            <Link key={item.href} href={item.href} style={{ textDecoration: 'none' }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                padding: '12px 16px',
                borderRadius: 'var(--radius-peblo-sm)',
                marginBottom: 4,
                background: isActive ? 'rgba(124, 92, 255, 0.08)' : 'transparent',
                color: isActive ? 'var(--color-peblo-purple)' : 'var(--color-peblo-text-secondary)',
                fontWeight: isActive ? 600 : 500,
                fontSize: 15,
                transition: 'all 0.2s ease',
                cursor: 'pointer',
              }}
              onMouseEnter={(e) => {
                if (!isActive) e.currentTarget.style.background = 'var(--color-peblo-surface-alt)';
              }}
              onMouseLeave={(e) => {
                if (!isActive) e.currentTarget.style.background = 'transparent';
              }}
              >
                <span style={{ fontSize: 18 }}>{item.icon}</span>
                {item.label}
              </div>
            </Link>
          );
        })}
      </nav>

      {/* User section */}
      <div style={{
        borderTop: '1px solid var(--color-peblo-border)',
        paddingTop: 16,
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          padding: '8px 12px',
          marginBottom: 8,
        }}>
          <div style={{
            width: 36, height: 36,
            borderRadius: '50%',
            background: 'linear-gradient(135deg, var(--color-peblo-mint), var(--color-peblo-sky))',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 16,
            fontWeight: 700,
            color: 'white',
            flexShrink: 0,
          }}>
            {user?.name?.[0]?.toUpperCase() || '?'}
          </div>
          <div style={{ overflow: 'hidden' }}>
            <div style={{
              fontSize: 14, fontWeight: 600,
              color: 'var(--color-peblo-text)',
              whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
            }}>
              {user?.name || 'User'}
            </div>
            <div style={{
              fontSize: 12,
              color: 'var(--color-peblo-text-muted)',
              whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
            }}>
              {user?.email || ''}
            </div>
          </div>
        </div>

        <button
          onClick={handleLogout}
          disabled={loggingOut}
          className="peblo-btn-ghost"
          style={{
            width: '100%',
            justifyContent: 'flex-start',
            color: 'var(--color-peblo-error)',
            fontSize: 14,
          }}
        >
          {loggingOut ? '⏳ Signing out...' : '🚪 Sign Out'}
        </button>
      </div>
    </aside>
  );
}
