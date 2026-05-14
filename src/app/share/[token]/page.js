'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';

export default function SharedNotePage() {
  const { token } = useParams();
  const [note, setNote] = useState(null);
  const [author, setAuthor] = useState('');
  const [viewCount, setViewCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchNote() {
      try {
        const res = await fetch(`/api/public/${token}`);
        const data = await res.json();

        if (!res.ok) {
          setError(data.error || 'Note not found');
          return;
        }

        setNote(data.note);
        setAuthor(data.author);
        setViewCount(data.viewCount);
      } catch {
        setError('Failed to load shared note');
      } finally {
        setLoading(false);
      }
    }
    fetchNote();
  }, [token]);

  if (loading) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: 'var(--color-peblo-bg)',
      }}>
        <span className="animate-pulse-soft" style={{
          fontSize: 18, color: 'var(--color-peblo-text-muted)',
        }}>
          Loading note...
        </span>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        background: 'var(--color-peblo-bg)',
        padding: 20,
      }}>
        <div style={{ fontSize: 64, marginBottom: 16 }}>🔍</div>
        <h1 style={{
          fontFamily: 'var(--font-heading)', fontSize: 24, fontWeight: 700,
          color: 'var(--color-peblo-text)', marginBottom: 8,
        }}>
          Note Not Found
        </h1>
        <p style={{
          color: 'var(--color-peblo-text-secondary)', fontSize: 15, marginBottom: 24,
        }}>
          {error}
        </p>
        <Link href="/" className="peblo-btn-primary">
          Go to Peblo
        </Link>
      </div>
    );
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'var(--color-peblo-bg)',
    }}>
      {/* Header */}
      <header style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '16px 32px',
        borderBottom: '1px solid var(--color-peblo-border)',
        background: 'var(--color-peblo-surface)',
      }}>
        <Link href="/" style={{ textDecoration: 'none' }}>
          <div style={{
            display: 'flex', alignItems: 'center', gap: 10,
          }}>
            <div style={{
              width: 28, height: 28,
              borderRadius: 'var(--radius-peblo-blob)',
              background: 'linear-gradient(135deg, var(--color-peblo-purple), var(--color-peblo-purple-light))',
            }} />
            <span style={{
              fontFamily: 'var(--font-heading)', fontSize: 20, fontWeight: 700,
              color: 'var(--color-peblo-purple)',
            }}>
              Peblo
            </span>
          </div>
        </Link>
        <span className="peblo-badge peblo-badge-purple">
          📖 Shared Note
        </span>
      </header>

      {/* Content */}
      <main className="animate-fade-in" style={{
        maxWidth: 720,
        margin: '40px auto',
        padding: '0 20px',
      }}>
        <div className="peblo-card" style={{ padding: '40px 36px' }}>
          <h1 style={{
            fontFamily: 'var(--font-heading)', fontSize: 32, fontWeight: 700,
            color: 'var(--color-peblo-text)', marginBottom: 12,
          }}>
            {note.title || 'Untitled Note'}
          </h1>

          {/* Meta */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: 16,
            marginBottom: 24, flexWrap: 'wrap',
          }}>
            <span style={{ fontSize: 13, color: 'var(--color-peblo-text-secondary)' }}>
              ✍️ {author}
            </span>
            <span style={{ fontSize: 13, color: 'var(--color-peblo-text-muted)' }}>
              📅 {new Date(note.updatedAt).toLocaleDateString('en-US', {
                year: 'numeric', month: 'long', day: 'numeric',
              })}
            </span>
            <span style={{ fontSize: 13, color: 'var(--color-peblo-text-muted)' }}>
              📖 {note.wordCount || 0} words
            </span>
            <span style={{ fontSize: 13, color: 'var(--color-peblo-text-muted)' }}>
              👁️ {viewCount} views
            </span>
          </div>

          {/* Tags */}
          {note.tags && note.tags.length > 0 && (
            <div style={{ display: 'flex', gap: 8, marginBottom: 24, flexWrap: 'wrap' }}>
              {note.tags.map((tag) => (
                <span key={tag} className="peblo-badge peblo-badge-purple" style={{ fontSize: 12 }}>
                  {tag}
                </span>
              ))}
            </div>
          )}

          {/* Divider */}
          <div style={{
            height: 1, background: 'var(--color-peblo-border)', marginBottom: 24,
          }} />

          {/* Note content */}
          <div style={{
            fontSize: 16, lineHeight: 1.8,
            color: 'var(--color-peblo-text)',
            whiteSpace: 'pre-wrap',
            fontFamily: 'var(--font-body)',
          }}>
            {note.content || 'This note is empty.'}
          </div>
        </div>

        {/* CTA */}
        <div style={{
          textAlign: 'center', marginTop: 32, marginBottom: 40,
        }}>
          <p style={{
            fontSize: 14, color: 'var(--color-peblo-text-muted)', marginBottom: 12,
          }}>
            Create your own AI-powered notes
          </p>
          <Link href="/signup" className="peblo-btn-primary">
            Try Peblo Free →
          </Link>
        </div>
      </main>
    </div>
  );
}
