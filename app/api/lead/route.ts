import { NextRequest, NextResponse } from 'next/server';

// In-memory store for demo purposes. Swap for a database in production.
const leads: Array<Record<string, string>> = [];

export async function POST(req: NextRequest) {
  const body = await req.json();

  if (!body.name || !body.email || !body.company) {
    return NextResponse.json(
      { error: 'name, email, and company are required' },
      { status: 400 }
    );
  }

  leads.push({ ...body, submittedAt: new Date().toISOString() });

  return NextResponse.json({ ok: true }, { status: 201 });
}

export async function GET() {
  return NextResponse.json({ leads });
}
