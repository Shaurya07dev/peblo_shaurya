import { NextResponse } from 'next/server';
import { db } from '@/lib/firebase-admin';
import { getSession } from '@/lib/session';
import { v4 as uuidv4 } from 'uuid';

/**
 * POST /api/notes/[id]/share - Create a share link
 */
export async function POST(request, { params }) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;
    const doc = await db.collection('notes').doc(id).get();

    if (!doc.exists || doc.data().userId !== session.userId) {
      return NextResponse.json({ error: 'Note not found' }, { status: 404 });
    }

    // Check if share link already exists
    const existingSnap = await db.collection('share_links')
      .where('noteId', '==', id)
      .limit(1)
      .get();

    if (!existingSnap.empty) {
      const existing = existingSnap.docs[0];
      return NextResponse.json({
        shareLink: { id: existing.id, ...existing.data() },
      });
    }

    // Create new share link
    const token = uuidv4();
    const shareLinkData = {
      noteId: id,
      userId: session.userId,
      token,
      createdAt: new Date().toISOString(),
      viewCount: 0,
    };

    const shareRef = await db.collection('share_links').add(shareLinkData);

    return NextResponse.json({
      shareLink: { id: shareRef.id, ...shareLinkData },
    }, { status: 201 });
  } catch (error) {
    console.error('POST /api/notes/[id]/share error:', error);
    return NextResponse.json({ error: 'Failed to create share link' }, { status: 500 });
  }
}

/**
 * DELETE /api/notes/[id]/share - Remove share link
 */
export async function DELETE(request, { params }) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;
    const snap = await db.collection('share_links')
      .where('noteId', '==', id)
      .where('userId', '==', session.userId)
      .get();

    const batch = db.batch();
    snap.docs.forEach((doc) => batch.delete(doc.ref));
    await batch.commit();

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('DELETE /api/notes/[id]/share error:', error);
    return NextResponse.json({ error: 'Failed to delete share link' }, { status: 500 });
  }
}
