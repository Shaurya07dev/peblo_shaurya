'use client';

import { useState, useEffect } from 'react';

export default function ShareModal({ noteId, noteTitle, onClose }) {
  const [shareLink, setShareLink] = useState(null);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  // Check if link already exists
  useEffect(() => {
    async function checkExisting() {
      setLoading(true);
      try {
        const res = await fetch(`/api/notes/${noteId}/share`, { method: 'POST' });
        const data = await res.json();
        if (data.shareLink) {
          setShareLink(data.shareLink);
        }
      } catch (error) {
        console.error('Failed to check share link:', error);
      } finally {
        setLoading(false);
      }
    }
    checkExisting();
  }, [noteId]);

  async function handleCreateLink() {
    setLoading(true);
    try {
      const res = await fetch(`/api/notes/${noteId}/share`, { method: 'POST' });
      const data = await res.json();
      if (data.shareLink) {
        setShareLink(data.shareLink);
      }
    } catch (error) {
      console.error('Failed to create share link:', error);
    } finally {
      setLoading(false);
    }
  }

  async function handleRemoveLink() {
    setLoading(true);
    try {
      await fetch(`/api/notes/${noteId}/share`, { method: 'DELETE' });
      setShareLink(null);
    } catch (error) {
      console.error('Failed to remove share link:', error);
    } finally {
      setLoading(false);
    }
  }

  function handleCopy() {
    const url = `${window.location.origin}/share/${shareLink.token}`;
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div style={{
      position: 'fixed', inset: 0,
      background: 'rgba(0,0,0,0.4)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      zIndex: 1000,
      padding: 20,
    }}
      onClick={onClose}
    >
      <div
        className="peblo-card animate-slide-up"
        style={{
          width: '100%', maxWidth: 460,
          padding: '32px 28px',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <h2 style={{
          fontFamily: 'var(--font-heading)', fontSize: 20, fontWeight: 700,
          color: 'var(--color-peblo-text)', marginBottom: 4,
        }}>
          🔗 Share Note
        </h2>
        <p style={{
          fontSize: 14, color: 'var(--color-peblo-text-muted)', marginBottom: 24,
        }}>
          {noteTitle}
        </p>

        {loading ? (
          <div style={{
            textAlign: 'center', padding: 20,
            color: 'var(--color-peblo-text-muted)',
          }}>
            <span className="animate-pulse-soft">Loading...</span>
          </div>
        ) : shareLink ? (
          <div>
            <div style={{
              display: 'flex', gap: 8, marginBottom: 16,
            }}>
              <input
                type="text"
                className="peblo-input"
                readOnly
                value={`${typeof window !== 'undefined' ? window.location.origin : ''}/share/${shareLink.token}`}
                style={{ fontSize: 13, padding: '10px 14px' }}
              />
              <button
                onClick={handleCopy}
                className="peblo-btn-primary"
                style={{ padding: '10px 16px', fontSize: 13, whiteSpace: 'nowrap' }}
              >
                {copied ? '✓ Copied!' : '📋 Copy'}
              </button>
            </div>

            <div style={{
              fontSize: 12, color: 'var(--color-peblo-text-muted)', marginBottom: 16,
            }}>
              👁️ {shareLink.viewCount || 0} views
            </div>

            <button
              onClick={handleRemoveLink}
              className="peblo-btn-ghost"
              style={{
                color: 'var(--color-peblo-error)',
                fontSize: 13,
              }}
            >
              🗑️ Remove Share Link
            </button>
          </div>
        ) : (
          <button
            onClick={handleCreateLink}
            className="peblo-btn-primary"
            style={{ width: '100%' }}
          >
            🔗 Create Public Link
          </button>
        )}

        <div style={{ textAlign: 'right', marginTop: 20 }}>
          <button onClick={onClose} className="peblo-btn-ghost">
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
