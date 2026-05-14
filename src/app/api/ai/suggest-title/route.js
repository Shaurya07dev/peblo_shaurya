import { NextResponse } from 'next/server';
import { getSession } from '@/lib/session';
import { suggestTitle } from '@/lib/gemini';

export async function POST(request) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { content } = await request.json();
    const title = await suggestTitle(content);

    return NextResponse.json({ title });
  } catch (error) {
    console.error('AI Suggest Title error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to suggest title' },
      { status: 500 }
    );
  }
}
