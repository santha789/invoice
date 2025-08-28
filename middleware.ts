import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
  // Ambil token Supabase dari cookie
  const token = req.cookies.get("sb-access-token");

  // Proteksi semua route /app/*
  if (req.nextUrl.pathname.startsWith("/app") && !token) {
    const loginUrl = new URL("/login", req.url);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

// Hanya jalankan middleware untuk route /app/*
export const config = {
  matcher: ["/app/:path*"],
};
