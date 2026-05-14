'use client';

import { useState } from 'react';

export default function AIPanel({ content, onClose, onApplyTitle }) {
  const [activeTab, setActiveTab] = useState('summary');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const tabs = [
    { id: 'summary', icon: '📋', label: 'Summary' },
    { id: 'actions', icon: '✅', label: 'Actions' },
    { id: 'title', icon: '💡', label: 'Title' },
  ];

  async function handleGenerate(tab) {
    setActiveTab(tab);
    setLoading(true);
    setError('');
    setResult('');

    const endpoints = {
      summary: '/api/ai/summary',
      actions: '/api/ai/action-items',
      title: '/api/ai/suggest-title',
    };

    try {
      const res = await fetch(endpoints[tab], {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'AI generation failed');
        return;
      }

      setResult(data.summary || data.actionItems || data.title || '');
    } catch {
      setError('Failed to connect to AI service');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{
      width: 340,
      borderLeft: '1px solid var(--color-peblo-border)',
      background: 'var(--color-peblo-surface)',
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden',
    }}
      className="animate-slide-left"
    >
      {/* Header */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '16px 20px',
        borderBottom: '1px solid var(--color-peblo-border)',
      }}>
        <h3 style={{
          fontFamily: 'var(--font-heading)', fontSize: 16, fontWeight: 700,
          color: 'var(--color-peblo-text)',
          display: 'flex', alignItems: 'center', gap: 8,
        }}>
          🧠 AI Assistant
        </h3>
        <button onClick={onClose} className="peblo-btn-ghost" style={{ padding: '4px 8px' }}>
          ✕
        </button>
      </div>

      {/* Tabs */}
      <div style={{
        display: 'flex', gap: 4, padding: '12px 16px',
        borderBottom: '1px solid var(--color-peblo-border)',
      }}>
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => handleGenerate(tab.id)}
            disabled={loading}
            style={{
              flex: 1,
              padding: '8px 4px',
              borderRadius: 'var(--radius-peblo-sm)',
              border: 'none',
              background: activeTab === tab.id ? 'rgba(124, 92, 255, 0.1)' : 'transparent',
              color: activeTab === tab.id ? 'var(--color-peblo-purple)' : 'var(--color-peblo-text-secondary)',
              fontFamily: 'var(--font-heading)',
              fontWeight: activeTab === tab.id ? 700 : 500,
              fontSize: 12,
              cursor: loading ? 'wait' : 'pointer',
              transition: 'all 0.2s ease',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 4,
            }}
          >
            <span style={{ fontSize: 18 }}>{tab.icon}</span>
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div style={{
        flex: 1,
        padding: 20,
        overflow: 'auto',
      }}>
        {loading ? (
          <div style={{
            display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'center',
            padding: '40px 0',
            color: 'var(--color-peblo-text-muted)',
          }}>
            <span className="animate-spin-slow" style={{ fontSize: 32, display: 'block', marginBottom: 12 }}>
              🧠
            </span>
            <p style={{ fontSize: 14 }}>Thinking...</p>
          </div>
        ) : error ? (
          <div style={{
            background: 'rgba(239, 83, 80, 0.08)',
            border: '1px solid rgba(239, 83, 80, 0.2)',
            borderRadius: 'var(--radius-peblo-sm)',
            padding: 16,
            color: 'var(--color-peblo-error)',
            fontSize: 14,
          }}>
            {error}
          </div>
        ) : result ? (
          <div>
            <div style={{
              background: 'var(--color-peblo-surface-alt)',
              borderRadius: 'var(--radius-peblo-md)',
              padding: 20,
              fontSize: 14,
              lineHeight: 1.7,
              color: 'var(--color-peblo-text)',
              whiteSpace: 'pre-wrap',
            }}>
              {result}
            </div>

            {activeTab === 'title' && (
              <button
                onClick={() => {
                  onApplyTitle(result);
                  setResult('');
                }}
                className="peblo-btn-primary"
                style={{
                  width: '100%', marginTop: 12,
                  padding: '10px 20px', fontSize: 13,
                }}
              >
                ✨ Apply Title
              </button>
            )}
          </div>
        ) : (
          <div style={{
            textAlign: 'center', padding: '40px 16px',
            color: 'var(--color-peblo-text-muted)',
          }}>
            <div style={{ fontSize: 40, marginBottom: 12 }}>✨</div>
            <p style={{ fontSize: 14, lineHeight: 1.6 }}>
              Click a tab above to generate AI-powered insights from your note
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
