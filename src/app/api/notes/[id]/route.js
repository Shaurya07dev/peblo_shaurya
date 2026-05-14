import { NextResponse } from 'next/server';
import { db } from '@/lib/firebase-admin';
import { getSession } from '@/lib/session';

/**
 * GET /api/notes/[id] - Get a single note
 */
export async function GET(request, { params }) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;
    const doc = await db.collection('notes').doc(id).get();

    if (!doc.exists) {
      return NextResponse.json({ error: 'Note not found' }, { status: 404 });
    }

    const note = doc.data();
    if (note.userId !== session.userId) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    return NextResponse.json({ note: { id: doc.id, ...note } });
  } catch (error) {
    console.error('GET /api/notes/[id] error:', error);
    return NextResponse.json({ error: 'Failed to fetch note' }, { status: 500 });
  }
}

/**
 * PATCH /api/notes/[id] - Update a note
 */
export async function PATCH(request, { params }) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;
    const doc = await db.collection('notes').doc(id).get();

    if (!doc.exists) {
      return NextResponse.json({ error: 'Note not found' }, { status: 404 });
    }

    const note = doc.data();
    if (note.userId !== session.userId) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const body = await request.json();
    const updates = {
      updatedAt: new Date().toISOString(),
    };

    if (body.title !== undefined) updates.title = body.title;
    if (body.content !== undefined) {
      updates.content = body.content;
      updates.wordCount = body.content.split(/\s+/).filter(Boolean).length;
    }
    if (body.tags !== undefined) updates.tags = body.tags;
    if (body.isPinned !== undefined) updates.isPinned = body.isPinned;

    await db.collection('notes').doc(id).update(updates);

    return NextResponse.json({
      note: { id, ...note, ...updates },
    });
  } catch (error) {
    console.error('PATCH /api/notes/[id] error:', error);
    return NextResponse.json({ error: 'Failed to update note' }, { status: 500 });
  }
}

/**
 * DELETE /api/notes/[id] - Delete a note
 */
export async function DELETE(request, { params }) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;
    const doc = await db.collection('notes').doc(id).get();

    if (!doc.exists) {
      return NextResponse.json({ error: 'Note not found' }, { status: 404 });
    }

    const note = doc.data();
    if (note.userId !== session.userId) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    await db.collection('notes').doc(id).delete();

    // Also delete any share links for this note
    const shareSnap = await db.collection('share_links')
      .where('noteId', '==', id)
      .get();
    
    const batch = db.batch();
    shareSnap.docs.forEach((doc) => batch.delete(doc.ref));
    await batch.commit();

    // Update user's notes count
    const userRef = db.collection('users').doc(session.userId);
    const userDoc = await userRef.get();
    if (userDoc.exists) {
      const currentCount = userDoc.data().notesCount || 0;
      await userRef.update({
        notesCount: Math.max(0, currentCount - 1),
      });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('DELETE /api/notes/[id] error:', error);
    return NextResponse.json({ error: 'Failed to delete note' }, { status: 500 });
  }
}
