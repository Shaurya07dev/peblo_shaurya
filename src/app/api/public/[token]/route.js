import { NextResponse } from 'next/server';
import { db } from '@/lib/firebase-admin';

/**
 * GET /api/public/[token] - Get a publicly shared note
 */
export async function GET(request, { params }) {
  try {
    const { token } = await params;

    // Find the share link by token
    const shareSnap = await db.collection('share_links')
      .where('token', '==', token)
      .limit(1)
      .get();

    if (shareSnap.empty) {
      return NextResponse.json({ error: 'Share link not found' }, { status: 404 });
    }

    const shareDoc = shareSnap.docs[0];
    const shareData = shareDoc.data();

    // Get the note
    const noteDoc = await db.collection('notes').doc(shareData.noteId).get();
    if (!noteDoc.exists) {
      return NextResponse.json({ error: 'Note not found' }, { status: 404 });
    }

    const noteData = noteDoc.data();

    // Increment view count
    await shareDoc.ref.update({
      viewCount: (shareData.viewCount || 0) + 1,
    });

    // Get author name
    const userDoc = await db.collection('users').doc(shareData.userId).get();
    const authorName = userDoc.exists ? userDoc.data().name : 'Anonymous';

    return NextResponse.json({
      note: {
        title: noteData.title,
        content: noteData.content,
        createdAt: noteData.createdAt,
        updatedAt: noteData.updatedAt,
        wordCount: noteData.wordCount,
        tags: noteData.tags || [],
      },
      author: authorName,
      viewCount: (shareData.viewCount || 0) + 1,
    });
  } catch (error) {
    console.error('GET /api/public/[token] error:', error);
    return NextResponse.json({ error: 'Failed to fetch shared note' }, { status: 500 });
  }
}
