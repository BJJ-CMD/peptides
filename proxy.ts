import { NextResponse, type NextRequest } from "next/server"
import { getRegionalLanguage, REGIONAL_LANGUAGE_HEADER } from "@/lib/regional-language"

export function proxy(request: NextRequest) {
  const locale = getRegionalLanguage(request.nextUrl.pathname)
  if (!locale && !request.headers.has(REGIONAL_LANGUAGE_HEADER)) {
    return NextResponse.next()
  }

  const headers = new Headers(request.headers)
  // Never accept this internal locale header from an incoming request.
  headers.delete(REGIONAL_LANGUAGE_HEADER)
  if (locale) headers.set(REGIONAL_LANGUAGE_HEADER, locale)
  return NextResponse.next({ request: { headers } })
}

export const config = {
  matcher: [
    "/peptides-azerbaijan",
    "/peptides-baku",
    "/ru/peptidy-azerbaijan",
    "/ru/peptidy-baku",
    { source: "/:path*", has: [{ type: "header", key: "x-pap-regional-language" }] },
  ],
}
