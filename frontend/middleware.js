import { NextResponse } from "next/server";

const protectedPrefixes = ["/dashboard", "/profile", "/create-post", "/my-posts"];

export function middleware(request) {
  const { pathname } = request.nextUrl;
  const hasToken = Boolean(request.cookies.get("blog_token")?.value);
  const isProtected =
    protectedPrefixes.some((prefix) => pathname.startsWith(prefix)) ||
    /^\/posts\/[^/]+\/edit$/.test(pathname);

  if (isProtected && !hasToken) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("next", pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/profile/:path*", "/create-post/:path*", "/my-posts/:path*", "/posts/:id/edit"]
};
