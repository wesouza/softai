import { NextResponse } from "next/server";
import { z } from "zod";
import prisma from "@/lib/prisma";
import { setSessionCookie, signSession, verifyPassword } from "@/lib/auth";

const Schema = z.object({
  email: z.email(),
  password: z.string().min(1),
});

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const parsed = Schema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: "Dados inválidos" }, { status: 400 });
  }

  const { email, password } = parsed.data;

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    return NextResponse.json({ error: "Credenciais inválidas" }, { status: 401 });
  }

  const ok = await verifyPassword(password, user.password);
  if (!ok) {
    return NextResponse.json({ error: "Credenciais inválidas" }, { status: 401 });
  }

  const token = await signSession({ userId: user.id, email: user.email });

  const res = NextResponse.json({
    user: { id: user.id, email: user.email, name: user.name },
  });

  setSessionCookie(res, token);
  return res;
}
