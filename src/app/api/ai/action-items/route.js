import { NextResponse } from 'next/server';
import { getSession } from '@/lib/session';
import { extractActionItems } from '@/lib/gemini';

export async function POST(request) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { content } = await request.json();
    const actionItems = await extractActionItems(content);

    return NextResponse.json({ actionItems });
  } catch (error) {
    console.error('AI Action Items error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to extract action items' },
      { status: 500 }
    );
  }
}
