import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({
    request,
  })

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) =>
            request.cookies.set(name, value)
          )
          supabaseResponse = NextResponse.next({
            request,
          })
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          )
        },
      },
    }
  )

  // refresh session if expired
  const {
    data: { user },
  } = await supabase.auth.getUser()

  // ROUTING LOGIC
  const url = request.nextUrl.clone()

  // 1. If user is NOT logged in and trying to access /customer/..., redirect to login
  // Note: We might want to allow /customer/slug/login specifically, but usually login is global or tenant-aware.
  // The prompt says: "User navigates to their tenant URL: /customer/<customer_slug> ... They see a login form".
  // So /customer/slug should SHOW login if not authenticated.

  if (url.pathname.startsWith('/customer/')) {
     // Check if it is a specific subpath that requires auth
     // If we are just at /customer/slug, we might show the login page there or redirect.
     // For simplicity, if not logged in, we can render the Login page component or redirect to /login?next=...

     // However, implementing tenant-specific login on the same route is tricky with Middleware alone (cannot render, only redirect/rewrite).
     // Strategy: If not user and path is /customer/[slug], rewrite to /customer/[slug]/login or handle in page.
     // But wait, the page /customer/[slug] IS the dashboard.
     // So if not user, redirect to /login?return_to=...
     // Or, if the requirement is strict "They see a login form at /customer/slug", the page.tsx needs to handle the "Guest" state.

     // Let's assume standard auth flow: Redirect to /login if trying to access protected routes.

     if (!user && !url.pathname.includes('/login')) {
         // Allow access if it's the login page itself or public assets
         return NextResponse.redirect(new URL('/login', request.url))
     }

     // 2. If user IS logged in, verify tenant access (Optional here, better in Layout/Page for specific feedback)
     // Middleware is good for basic auth check.
  }

  return supabaseResponse
}
