import { NextResponse } from "next/server";
import { readSession } from "../../../../lib/auth";

export async function GET(request) {
  const session = readSession(request);
  if (!session) return NextResponse.json({ user: null });
  return NextResponse.json({
    user: { id: session.sub, name: session.name, email: session.email },
  });
}
