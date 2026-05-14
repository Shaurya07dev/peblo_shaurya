'use client';

import { useRef, useEffect } from 'react';

export default function NoteEditor({ note, onChange }) {
  const textareaRef = useRef(null);

  // Auto-resize textarea
  useEffect(() => {
    const el = textareaRef.current;
    if (el) {
      el.style.height = 'auto';
      el.style.height = el.scrollHeight + 'px';
    }
  }, [note.content]);

  return (
    <div style={{
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      padding: '24px 32px',
      overflow: 'auto',
    }}>
      {/* Title */}
      <input
        type="text"
        value={note.title || ''}
        onChange={(e) => onChange({ title: e.target.value })}
        placeholder="Note title..."
        style={{
          fontFamily: 'var(--font-heading)',
          fontSize: 28,
          fontWeight: 700,
          color: 'var(--color-peblo-text)',
          border: 'none',
          outline: 'none',
          background: 'transparent',
          marginBottom: 8,
          padding: 0,
          width: '100%',
        }}
      />

      {/* Tags */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: 6,
        marginBottom: 20,
        flexWrap: 'wrap',
      }}>
        {(note.tags || []).map((tag, idx) => (
          <span key={idx} className="peblo-badge peblo-badge-purple" style={{ fontSize: 11 }}>
            {tag}
            <button
              onClick={() => {
                const newTags = note.tags.filter((_, i) => i !== idx);
                onChange({ tags: newTags });
              }}
              style={{
                background: 'none', border: 'none', cursor: 'pointer',
                color: 'var(--color-peblo-purple)', fontSize: 12, padding: '0 2px',
                marginLeft: 2,
              }}
            >
              ×
            </button>
          </span>
        ))}
        <input
          type="text"
          placeholder="+ Add tag"
          style={{
            border: 'none',
            outline: 'none',
            background: 'transparent',
            fontSize: 12,
            color: 'var(--color-peblo-text-muted)',
            width: 80,
            padding: '4px 0',
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && e.target.value.trim()) {
              const tag = e.target.value.trim();
              if (!(note.tags || []).includes(tag)) {
                onChange({ tags: [...(note.tags || []), tag] });
              }
              e.target.value = '';
            }
          }}
        />
      </div>

      {/* Content */}
      <textarea
        ref={textareaRef}
        value={note.content || ''}
        onChange={(e) => onChange({ content: e.target.value })}
        placeholder="Start writing your note... ✨"
        style={{
          fontFamily: 'var(--font-body)',
          fontSize: 15,
          lineHeight: 1.8,
          color: 'var(--color-peblo-text)',
          border: 'none',
          outline: 'none',
          background: 'transparent',
          resize: 'none',
          minHeight: 300,
          width: '100%',
          flex: 1,
        }}
      />
    </div>
  );
}
