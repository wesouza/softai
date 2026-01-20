import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getSessionCookie, verifySession } from "@/lib/auth";

export async function GET() {
  const token = await getSessionCookie(); // ✅ await aqui
  if (!token) return NextResponse.json({ user: null }, { status: 200 });

  try {
    const session = await verifySession(token);

    const user = await prisma.user.findUnique({
      where: { id: session.userId },
      select: { id: true, email: true, name: true, createdAt: true },
    });

    return NextResponse.json({ user: user ?? null }, { status: 200 });
  } catch (err) {
    console.error("[/api/auth/me] verify failed:", err);
    return NextResponse.json({ user: null }, { status: 200 });
  }
}
