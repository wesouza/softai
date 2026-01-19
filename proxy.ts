import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { jwtVerify } from "jose";

const PUBLIC_ROUTES = ["/login", "/forgot-password", "/register"];
const COOKIE_NAME = "session";

function isPublic(pathname: string) {
  return PUBLIC_ROUTES.some(
    (route) => pathname === route || pathname.startsWith(route + "/")
  );
}

async function isValidSessionToken(token: string) {
  try {
    const secret = process.env.JWT_SECRET;
    if (!secret) return false;

    await jwtVerify(token, new TextEncoder().encode(secret));
    return true;
  } catch {
    return false;
  }
}

export async function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;

  const token = req.cookies.get(COOKIE_NAME)?.value;
  const publicRoute = isPublic(pathname);

  const loggedIn = token ? await isValidSessionToken(token) : false;

  // 🔐 NÃO LOGADO tentando acessar rota privada (inclui "/")
  if (!loggedIn && !publicRoute) {
    const url = req.nextUrl.clone();
    url.pathname = "/login";

    const res = NextResponse.redirect(url);

    // se tinha token inválido, limpa
    if (token) res.cookies.set(COOKIE_NAME, "", { path: "/", maxAge: 0 });

    return res;
  }

  // 🔒 LOGADO tentando acessar rota pública
  if (loggedIn && publicRoute) {
    const url = req.nextUrl.clone();
    url.pathname = "/";
    return NextResponse.redirect(url);
  }

  // Token existe mas é inválido e a rota é pública -> só limpa e deixa passar
  if (token && !loggedIn && publicRoute) {
    const res = NextResponse.next();
    res.cookies.set(COOKIE_NAME, "", { path: "/", maxAge: 0 });
    return res;
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
