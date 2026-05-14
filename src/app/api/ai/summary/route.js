import { NextResponse } from 'next/server';
import { getSession } from '@/lib/session';
import { generateSummary } from '@/lib/gemini';

export async function POST(request) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { content } = await request.json();
    const summary = await generateSummary(content);

    return NextResponse.json({ summary });
  } catch (error) {
    console.error('AI Summary error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to generate summary' },
      { status: 500 }
    );
  }
}
