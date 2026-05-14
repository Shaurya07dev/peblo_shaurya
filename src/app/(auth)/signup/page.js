'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function SignupPage() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');

    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setLoading(true);

    try {
      const res = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Signup failed');
        return;
      }

      router.push('/dashboard');
      router.refresh();
    } catch {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="peblo-card animate-fade-in" style={{
      width: '100%',
      maxWidth: 440,
      padding: '40px 36px',
    }}>
      {/* Logo */}
      <div style={{ textAlign: 'center', marginBottom: 32 }}>
        <div style={{
          width: 48, height: 48, margin: '0 auto 16px',
          borderRadius: 'var(--radius-peblo-blob)',
          background: 'linear-gradient(135deg, var(--color-peblo-purple), var(--color-peblo-purple-light))',
        }} />
        <h1 style={{
          fontFamily: 'var(--font-heading)',
          fontSize: 28,
          fontWeight: 700,
          color: 'var(--color-peblo-text)',
          marginBottom: 4,
        }}>
          Create your account
        </h1>
        <p style={{ color: 'var(--color-peblo-text-secondary)', fontSize: 15 }}>
          Join Peblo and start writing smarter
        </p>
      </div>

      {error && (
        <div style={{
          background: 'rgba(239, 83, 80, 0.1)',
          border: '1px solid rgba(239, 83, 80, 0.3)',
          borderRadius: 'var(--radius-peblo-sm)',
          padding: '12px 16px',
          marginBottom: 20,
          color: 'var(--color-peblo-error)',
          fontSize: 14,
        }}>
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: 16 }}>
          <label style={{
            display: 'block', marginBottom: 6,
            fontSize: 14, fontWeight: 600, color: 'var(--color-peblo-text)',
          }}>
            Name
          </label>
          <input
            type="text"
            className="peblo-input"
            placeholder="Your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div style={{ marginBottom: 16 }}>
          <label style={{
            display: 'block', marginBottom: 6,
            fontSize: 14, fontWeight: 600, color: 'var(--color-peblo-text)',
          }}>
            Email
          </label>
          <input
            type="email"
            className="peblo-input"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div style={{ marginBottom: 24 }}>
          <label style={{
            display: 'block', marginBottom: 6,
            fontSize: 14, fontWeight: 600, color: 'var(--color-peblo-text)',
          }}>
            Password
          </label>
          <input
            type="password"
            className="peblo-input"
            placeholder="Min. 6 characters"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={6}
          />
        </div>

        <button
          type="submit"
          className="peblo-btn-primary"
          disabled={loading}
          style={{ width: '100%', padding: '14px 28px', fontSize: 16 }}
        >
          {loading ? (
            <span className="animate-spin-slow" style={{ display: 'inline-block' }}>⏳</span>
          ) : 'Create Account'}
        </button>
      </form>

      <p style={{
        textAlign: 'center',
        marginTop: 24,
        fontSize: 14,
        color: 'var(--color-peblo-text-secondary)',
      }}>
        Already have an account?{' '}
        <Link href="/login" style={{
          color: 'var(--color-peblo-purple)',
          fontWeight: 600,
          textDecoration: 'none',
        }}>
          Sign in
        </Link>
      </p>
    </div>
  );
}
