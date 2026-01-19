import { NextResponse } from "next/server";
import  prisma  from "@/lib/prisma";
import { getSessionCookie, verifySession } from "@/lib/auth";

export async function GET() {
  const token = getSessionCookie();
  if (!token) return NextResponse.json({ user: null }, { status: 200 });

  try {
    const session = await verifySession(token);
    const user = await prisma.user.findUnique({
      where: { id: session.userId },
      select: { id: true, email: true, name: true, createdAt: true },
    });

    return NextResponse.json({ user: user ?? null });
  } catch {
    return NextResponse.json({ user: null }, { status: 200 });
  }
}
