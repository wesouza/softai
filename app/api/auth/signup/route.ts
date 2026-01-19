import { NextResponse } from "next/server";
import { z } from "zod";
import  prisma  from "@/lib/prisma";
import { hashPassword, setSessionCookie, signSession } from "@/lib/auth";

const Schema = z.object({
  name: z.string().min(2).optional(),
  email: z.string().email(),
  password: z.string().min(6),
});

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const parsed = Schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Dados inválidos" }, { status: 400 });
  }

  const { name, email, password } = parsed.data;

  const exists = await prisma.user.findUnique({ where: { email } });
  if (exists) {
    return NextResponse.json({ error: "Email já cadastrado" }, { status: 409 });
  }

  const user = await prisma.user.create({
    data: {
      name: name ?? null,
      email,
      password: await hashPassword(password),
    },
    select: { id: true, email: true, name: true },
  });

  const token = await signSession({ userId: user.id, email: user.email });
  setSessionCookie(token);

  return NextResponse.json({ user });
}
