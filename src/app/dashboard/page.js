'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import NoteEditor from '@/components/NoteEditor';
import AIPanel from '@/components/AIPanel';
import ShareModal from '@/components/ShareModal';

export default function DashboardPage() {
  const [notes, setNotes] = useState([]);
  const [selectedNote, setSelectedNote] = useState(null);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [showAI, setShowAI] = useState(false);
  const [showShare, setShowShare] = useState(false);
  const saveTimerRef = useRef(null);

  // Fetch notes
  const fetchNotes = useCallback(async () => {
    try {
      const res = await fetch(`/api/notes?search=${encodeURIComponent(search)}`);
      const data = await res.json();
      if (data.notes) {
        setNotes(data.notes);
      }
    } catch (error) {
      console.error('Failed to fetch notes:', error);
    } finally {
      setLoading(false);
    }
  }, [search]);

  useEffect(() => {
    fetchNotes();
  }, [fetchNotes]);

  // Create new note
  async function handleCreateNote() {
    setCreating(true);
    try {
      const res = await fetch('/api/notes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: 'Untitled Note', content: '' }),
      });
      const data = await res.json();
      if (data.note) {
        setNotes((prev) => [data.note, ...prev]);
        setSelectedNote(data.note);
      }
    } catch (error) {
      console.error('Failed to create note:', error);
    } finally {
      setCreating(false);
    }
  }

  // Auto-save note
  function handleNoteChange(updates) {
    if (!selectedNote) return;

    // Update local state immediately
    const updated = { ...selectedNote, ...updates };
    setSelectedNote(updated);
    setNotes((prev) =>
      prev.map((n) => (n.id === updated.id ? updated : n))
    );

    // Debounced server save
    if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    saveTimerRef.current = setTimeout(async () => {
      try {
        await fetch(`/api/notes/${updated.id}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(updates),
        });
      } catch (error) {
        console.error('Auto-save failed:', error);
      }
    }, 800);
  }

  // Delete note
  async function handleDeleteNote(noteId) {
    try {
      await fetch(`/api/notes/${noteId}`, { method: 'DELETE' });
      setNotes((prev) => prev.filter((n) => n.id !== noteId));
      if (selectedNote?.id === noteId) {
        setSelectedNote(null);
      }
    } catch (error) {
      console.error('Failed to delete note:', error);
    }
  }

  // Toggle pin
  async function handleTogglePin(noteId) {
    const note = notes.find((n) => n.id === noteId);
    if (!note) return;

    const newPinned = !note.isPinned;
    handleNoteChange({ isPinned: newPinned });

    try {
      await fetch(`/api/notes/${noteId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isPinned: newPinned }),
      });
    } catch (error) {
      console.error('Failed to toggle pin:', error);
    }
  }

  // Sort: pinned first, then by updatedAt
  const sortedNotes = [...notes].sort((a, b) => {
    if (a.isPinned && !b.isPinned) return -1;
    if (!a.isPinned && b.isPinned) return 1;
    return new Date(b.updatedAt) - new Date(a.updatedAt);
  });

  return (
    <div style={{ display: 'flex', gap: 0, height: 'calc(100vh - 64px)', overflow: 'hidden' }}>
      {/* Notes List Panel */}
      <div style={{
        width: 320,
        borderRight: '1px solid var(--color-peblo-border)',
        display: 'flex',
        flexDirection: 'column',
        flexShrink: 0,
        background: 'var(--color-peblo-surface)',
        borderRadius: 'var(--radius-peblo-lg) 0 0 var(--radius-peblo-lg)',
      }}>
        {/* Header */}
        <div style={{ padding: '20px 20px 12px' }}>
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            marginBottom: 16,
          }}>
            <h2 style={{
              fontFamily: 'var(--font-heading)', fontSize: 22, fontWeight: 700,
              color: 'var(--color-peblo-text)',
            }}>
              My Notes
            </h2>
            <button
              onClick={handleCreateNote}
              disabled={creating}
              className="peblo-btn-primary"
              style={{ padding: '8px 16px', fontSize: 13 }}
            >
              {creating ? '⏳' : '+ New'}
            </button>
          </div>

          {/* Search */}
          <input
            type="text"
            className="peblo-input"
            placeholder="🔍 Search notes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ padding: '10px 14px', fontSize: 14 }}
          />
        </div>

        {/* Notes list */}
        <div style={{ flex: 1, overflow: 'auto', padding: '0 12px 12px' }}>
          {loading ? (
            <div style={{
              textAlign: 'center', padding: 40,
              color: 'var(--color-peblo-text-muted)',
            }}>
              <span className="animate-pulse-soft">Loading notes...</span>
            </div>
          ) : sortedNotes.length === 0 ? (
            <div style={{
              textAlign: 'center', padding: '60px 20px',
              color: 'var(--color-peblo-text-muted)',
            }}>
              <div style={{ fontSize: 48, marginBottom: 12 }}>📝</div>
              <p style={{ fontSize: 15, fontWeight: 500 }}>No notes yet</p>
              <p style={{ fontSize: 13, marginTop: 4 }}>Click &quot;+ New&quot; to start writing</p>
            </div>
          ) : (
            sortedNotes.map((note) => (
              <div
                key={note.id}
                onClick={() => setSelectedNote(note)}
                style={{
                  padding: '14px 16px',
                  borderRadius: 'var(--radius-peblo-sm)',
                  marginBottom: 6,
                  cursor: 'pointer',
                  background: selectedNote?.id === note.id
                    ? 'rgba(124, 92, 255, 0.08)'
                    : 'transparent',
                  border: selectedNote?.id === note.id
                    ? '1px solid rgba(124, 92, 255, 0.2)'
                    : '1px solid transparent',
                  transition: 'all 0.2s ease',
                }}
                onMouseEnter={(e) => {
                  if (selectedNote?.id !== note.id) {
                    e.currentTarget.style.background = 'var(--color-peblo-surface-alt)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (selectedNote?.id !== note.id) {
                    e.currentTarget.style.background = 'transparent';
                  }
                }}
              >
                <div style={{
                  display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4,
                }}>
                  {note.isPinned && <span style={{ fontSize: 12 }}>📌</span>}
                  <span style={{
                    fontSize: 14, fontWeight: 600,
                    color: 'var(--color-peblo-text)',
                    whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
                    flex: 1,
                  }}>
                    {note.title || 'Untitled Note'}
                  </span>
                </div>
                <p style={{
                  fontSize: 12,
                  color: 'var(--color-peblo-text-muted)',
                  whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
                  margin: 0,
                }}>
                  {note.content?.slice(0, 80) || 'Empty note'}
                </p>
                <div style={{
                  fontSize: 11,
                  color: 'var(--color-peblo-text-muted)',
                  marginTop: 6,
                  display: 'flex', gap: 8,
                }}>
                  <span>{note.wordCount || 0} words</span>
                  <span>•</span>
                  <span>{new Date(note.updatedAt).toLocaleDateString()}</span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Editor Panel */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        {selectedNote ? (
          <>
            {/* Toolbar */}
            <div style={{
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              padding: '12px 24px',
              borderBottom: '1px solid var(--color-peblo-border)',
              background: 'var(--color-peblo-surface)',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <button
                  onClick={() => handleTogglePin(selectedNote.id)}
                  className="peblo-btn-ghost"
                  title={selectedNote.isPinned ? 'Unpin' : 'Pin'}
                >
                  {selectedNote.isPinned ? '📌' : '📍'}
                </button>
                <span style={{
                  fontSize: 12, color: 'var(--color-peblo-text-muted)',
                }}>
                  {selectedNote.wordCount || 0} words • Auto-saved
                </span>
              </div>

              <div style={{ display: 'flex', gap: 6 }}>
                <button
                  onClick={() => setShowAI(!showAI)}
                  className={showAI ? 'peblo-btn-primary' : 'peblo-btn-secondary'}
                  style={{ padding: '6px 14px', fontSize: 13 }}
                >
                  🧠 AI
                </button>
                <button
                  onClick={() => setShowShare(true)}
                  className="peblo-btn-ghost"
                  style={{ fontSize: 13 }}
                >
                  🔗 Share
                </button>
                <button
                  onClick={() => {
                    if (window.confirm('Delete this note?')) {
                      handleDeleteNote(selectedNote.id);
                    }
                  }}
                  className="peblo-btn-ghost"
                  style={{ color: 'var(--color-peblo-error)', fontSize: 13 }}
                >
                  🗑️ Delete
                </button>
              </div>
            </div>

            {/* Editor + AI Panel */}
            <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
              <NoteEditor
                note={selectedNote}
                onChange={handleNoteChange}
              />
              {showAI && (
                <AIPanel
                  content={selectedNote.content}
                  onClose={() => setShowAI(false)}
                  onApplyTitle={(title) => handleNoteChange({ title })}
                />
              )}
            </div>
          </>
        ) : (
          <div style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--color-peblo-text-muted)',
          }}>
            <div style={{ fontSize: 64, marginBottom: 16 }}>✍️</div>
            <h3 style={{
              fontFamily: 'var(--font-heading)', fontSize: 20, fontWeight: 600,
              color: 'var(--color-peblo-text-secondary)', marginBottom: 8,
            }}>
              Select a note or create a new one
            </h3>
            <p style={{ fontSize: 14, marginBottom: 20 }}>
              Your ideas are waiting to be polished ✨
            </p>
            <button
              onClick={handleCreateNote}
              disabled={creating}
              className="peblo-btn-primary"
            >
              {creating ? '⏳ Creating...' : '+ New Note'}
            </button>
          </div>
        )}
      </div>

      {/* Share Modal */}
      {showShare && selectedNote && (
        <ShareModal
          noteId={selectedNote.id}
          noteTitle={selectedNote.title}
          onClose={() => setShowShare(false)}
        />
      )}
    </div>
  );
}
