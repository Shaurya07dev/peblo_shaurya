import { NextResponse } from 'next/server';
import { db } from '@/lib/firebase-admin';
import { getSession } from '@/lib/session';

/**
 * GET /api/notes - List all notes for the current user
 */
export async function GET(request) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const search = searchParams.get('search') || '';

    let query = db.collection('notes')
      .where('userId', '==', session.userId)
      .orderBy('updatedAt', 'desc');

    const snapshot = await query.get();
    let notes = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    // Client-side search filtering (Firestore doesn't support full-text search)
    if (search) {
      const lowerSearch = search.toLowerCase();
      notes = notes.filter(
        (note) =>
          note.title?.toLowerCase().includes(lowerSearch) ||
          note.content?.toLowerCase().includes(lowerSearch)
      );
    }

    return NextResponse.json({ notes });
  } catch (error) {
    console.error('GET /api/notes error:', error);
    return NextResponse.json({ error: 'Failed to fetch notes' }, { status: 500 });
  }
}

/**
 * POST /api/notes - Create a new note
 */
export async function POST(request) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const now = new Date().toISOString();

    const noteData = {
      userId: session.userId,
      title: body.title || 'Untitled Note',
      content: body.content || '',
      tags: body.tags || [],
      isPinned: false,
      createdAt: now,
      updatedAt: now,
      wordCount: (body.content || '').split(/\s+/).filter(Boolean).length,
    };

    const docRef = await db.collection('notes').add(noteData);

    // Update user's notes count
    const userRef = db.collection('users').doc(session.userId);
    const userDoc = await userRef.get();
    if (userDoc.exists) {
      await userRef.update({
        notesCount: (userDoc.data().notesCount || 0) + 1,
      });
    }

    return NextResponse.json({
      note: { id: docRef.id, ...noteData },
    }, { status: 201 });
  } catch (error) {
    console.error('POST /api/notes error:', error);
    return NextResponse.json({ error: 'Failed to create note' }, { status: 500 });
  }
}
