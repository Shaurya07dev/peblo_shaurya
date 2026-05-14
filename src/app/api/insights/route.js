import { NextResponse } from 'next/server';
import { db } from '@/lib/firebase-admin';
import { getSession } from '@/lib/session';

/**
 * GET /api/insights - Get productivity insights for the current user
 */
export async function GET() {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Fetch all user notes
    const notesSnap = await db.collection('notes')
      .where('userId', '==', session.userId)
      .get();

    const notes = notesSnap.docs.map((doc) => doc.data());

    // Total stats
    const totalNotes = notes.length;
    const totalWords = notes.reduce((sum, n) => sum + (n.wordCount || 0), 0);

    // Activity by day of week
    const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const activityByDay = dayNames.map((name) => ({ name, count: 0 }));
    
    notes.forEach((note) => {
      const day = new Date(note.createdAt).getDay();
      activityByDay[day].count += 1;
    });

    // Notes over last 7 days
    const last7Days = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];
      const label = date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
      
      const count = notes.filter((n) => {
        const noteDate = new Date(n.createdAt).toISOString().split('T')[0];
        return noteDate === dateStr;
      }).length;

      last7Days.push({ date: label, count });
    }

    // Tags breakdown
    const tagCounts = {};
    notes.forEach((note) => {
      (note.tags || []).forEach((tag) => {
        tagCounts[tag] = (tagCounts[tag] || 0) + 1;
      });
    });

    const topTags = Object.entries(tagCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([name, count]) => ({ name, count }));

    // Writing streak
    const uniqueDays = new Set(
      notes.map((n) => new Date(n.createdAt).toISOString().split('T')[0])
    );
    
    let streak = 0;
    const today = new Date();
    for (let i = 0; i < 365; i++) {
      const checkDate = new Date(today);
      checkDate.setDate(today.getDate() - i);
      const dateStr = checkDate.toISOString().split('T')[0];
      if (uniqueDays.has(dateStr)) {
        streak++;
      } else if (i > 0) {
        break;
      }
    }

    // Average words per note
    const avgWords = totalNotes > 0 ? Math.round(totalWords / totalNotes) : 0;

    return NextResponse.json({
      totalNotes,
      totalWords,
      avgWords,
      streak,
      activityByDay,
      last7Days,
      topTags,
    });
  } catch (error) {
    console.error('GET /api/insights error:', error);
    return NextResponse.json({ error: 'Failed to fetch insights' }, { status: 500 });
  }
}
