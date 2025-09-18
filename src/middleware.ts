import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"
import { auth } from "@/lib/auth"

// Paths that require authentication
const protectedPaths = [
  "/dashboard",
  "/api/symptoms",
  "/api/prescriptions",
  "/api/doctor-visits",
  "/api/documents",
  "/api/chat",
  "/api/export",
  "/api/health-memory",
  "/api/audit-logs",
]

// Paths that should redirect to dashboard if authenticated
const authPaths = ["/auth/signin", "/auth/signup", "/"]

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Get the session
  const session = await auth()

  // Check if the path is protected and user is not authenticated
  const isProtectedPath = protectedPaths.some(path =>
    pathname.startsWith(path)
  )

  if (isProtectedPath && !session) {
    // Redirect to signin page
    const url = new URL("/auth/signin", request.url)
    url.searchParams.set("callbackUrl", pathname)
    return NextResponse.redirect(url)
  }

  // Check if user is authenticated and trying to access auth pages
  const isAuthPath = authPaths.some(path => pathname === path)

  if (isAuthPath && session) {
    // Redirect to dashboard
    return NextResponse.redirect(new URL("/dashboard", request.url))
  }

  // Add security headers
  const response = NextResponse.next()

  // Add CSRF protection for state-changing operations
  if (request.method !== "GET" && request.method !== "HEAD") {
    const origin = request.headers.get("origin")
    const host = request.headers.get("host")

    if (!origin || !host || !origin.includes(host)) {
      return new Response("Forbidden", { status: 403 })
    }
  }

  // Add session info to response headers for debugging (development only)
  if (process.env.NODE_ENV === "development") {
    response.headers.set("x-session-status", session ? "authenticated" : "unauthenticated")
    if (session?.user?.id) {
      response.headers.set("x-user-id", session.user.id)
    }
  }

  return response
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api/auth (NextAuth.js routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder files
     */
    "/((?!api/auth|_next/static|_next/image|favicon.ico|public).*)",
  ],
}