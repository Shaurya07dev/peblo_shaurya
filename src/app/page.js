import Link from 'next/link';

export default function HomePage() {
  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      background: 'var(--color-peblo-bg)',
    }}>
      {/* Navigation */}
      <nav style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '20px 40px',
        maxWidth: 1200,
        margin: '0 auto',
        width: '100%',
      }}>
        <div style={{
          fontFamily: 'var(--font-heading)',
          fontSize: 28,
          fontWeight: 700,
          color: 'var(--color-peblo-purple)',
          display: 'flex',
          alignItems: 'center',
          gap: 10,
        }}>
          <span style={{
            width: 36,
            height: 36,
            borderRadius: 'var(--radius-peblo-blob)',
            background: 'linear-gradient(135deg, var(--color-peblo-purple), var(--color-peblo-purple-light))',
            display: 'inline-block',
          }} />
          Peblo
        </div>
        <div style={{ display: 'flex', gap: 12 }}>
          <Link href="/login" className="peblo-btn-ghost" style={{ fontSize: 15 }}>
            Log In
          </Link>
          <Link href="/signup" className="peblo-btn-primary">
            Get Started Free
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <main style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '40px 20px',
        textAlign: 'center',
        maxWidth: 800,
        margin: '0 auto',
      }}>
        {/* Floating pebbles decoration */}
        <div className="animate-fade-in" style={{ position: 'relative', marginBottom: 32 }}>
          <div style={{
            position: 'absolute', top: -30, left: -60,
            width: 24, height: 24, borderRadius: '50%',
            background: 'var(--color-peblo-mint)', opacity: 0.7,
            animation: 'pulse-soft 3s ease-in-out infinite',
          }} />
          <div style={{
            position: 'absolute', top: -10, right: -40,
            width: 16, height: 16, borderRadius: '50%',
            background: 'var(--color-peblo-peach)', opacity: 0.7,
            animation: 'pulse-soft 3s ease-in-out infinite 0.5s',
          }} />
          <div style={{
            position: 'absolute', bottom: -20, left: -30,
            width: 20, height: 20, borderRadius: '50%',
            background: 'var(--color-peblo-sunny)', opacity: 0.7,
            animation: 'pulse-soft 3s ease-in-out infinite 1s',
          }} />
          <span className="peblo-badge-purple peblo-badge" style={{ fontSize: 14, padding: '6px 16px' }}>
            ✨ AI-Powered Notes
          </span>
        </div>

        <h1 className="animate-fade-in" style={{
          fontFamily: 'var(--font-heading)',
          fontSize: 'clamp(36px, 6vw, 64px)',
          fontWeight: 700,
          lineHeight: 1.1,
          marginBottom: 20,
          color: 'var(--color-peblo-text)',
          animationDelay: '0.1s',
        }}>
          Your ideas, <br />
          <span style={{
            background: 'linear-gradient(135deg, var(--color-peblo-purple), var(--color-peblo-purple-light))',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}>
            polished by AI
          </span>
        </h1>

        <p className="animate-fade-in" style={{
          fontSize: 18,
          color: 'var(--color-peblo-text-secondary)',
          lineHeight: 1.6,
          maxWidth: 520,
          marginBottom: 36,
          animationDelay: '0.2s',
        }}>
          Capture, organize, and supercharge your notes with AI-powered summaries, 
          action items, and productivity insights — all in one delightful workspace.
        </p>

        <div className="animate-fade-in" style={{
          display: 'flex', gap: 16, flexWrap: 'wrap', justifyContent: 'center',
          animationDelay: '0.3s',
        }}>
          <Link href="/signup" className="peblo-btn-primary" style={{ padding: '16px 36px', fontSize: 17 }}>
            Start Writing →
          </Link>
          <Link href="/login" className="peblo-btn-secondary" style={{ padding: '14px 32px', fontSize: 17 }}>
            Sign In
          </Link>
        </div>

        {/* Feature pills */}
        <div className="animate-fade-in" style={{
          display: 'flex', gap: 12, marginTop: 48, flexWrap: 'wrap', justifyContent: 'center',
          animationDelay: '0.4s',
        }}>
          {[
            { icon: '🧠', label: 'AI Summaries', cls: 'peblo-badge-purple' },
            { icon: '✅', label: 'Action Items', cls: 'peblo-badge-mint' },
            { icon: '📊', label: 'Insights', cls: 'peblo-badge-sky' },
            { icon: '🔗', label: 'Share Notes', cls: 'peblo-badge-peach' },
          ].map((f) => (
            <span key={f.label} className={`peblo-badge ${f.cls}`} style={{ padding: '8px 16px', fontSize: 13 }}>
              {f.icon} {f.label}
            </span>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer style={{
        textAlign: 'center',
        padding: '24px 20px',
        color: 'var(--color-peblo-text-muted)',
        fontSize: 13,
      }}>
        Built with 💜 — Peblo AI Notes
      </footer>
    </div>
  );
}
