import NextAuth from "next-auth";
import { NextResponse, type NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";
import authConfig from "@/auth.config";

const { auth } = NextAuth(authConfig);

type ProxyRequest = NextRequest & {
  auth?: {
    user?: {
      role?: string;
    };
  };
};

export default auth(async (request: ProxyRequest) => {
  const pathname = request.nextUrl.pathname;
  const token = await getToken({
    req: request,
    secret: process.env.AUTH_SECRET,
  });

  if (!token) {
    const signinUrl = new URL("/signin", request.nextUrl.origin);
    signinUrl.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(signinUrl);
  }

  if (token.role !== "ADMIN") {
    return NextResponse.redirect(new URL("/", request.nextUrl.origin));
  }

  return NextResponse.next();
});

export const config = {
  matcher: ["/admin/:path*"],
};
