import { NextResponse } from 'next/server';

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  return NextResponse.json({ 
    id: params.id,
    name: 'Test User',
    email: 'test@example.com'
  });
}

export async function POST() {
  return NextResponse.json(
    { error: 'Method not implemented' },
    { status: 501 }
  );
}

export async function PUT() {
  return NextResponse.json(
    { error: 'Method not implemented' },
    { status: 501 }
  );
}

export async function DELETE() {
  return NextResponse.json(
    { error: 'Method not implemented' },
    { status: 501 }
  );
}