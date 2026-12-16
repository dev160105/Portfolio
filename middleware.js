import { NextResponse } from "next/server";

// Logs one line per page visit so a visitor's IP can be found in Vercel's
// runtime logs (Hobby keeps them for 1 hour). Search the logs for "[visit]".
export function middleware(request) {
  const h = request.headers;
  const ip =
    h.get("x-real-ip") ||
    (h.get("x-forwarded-for") || "").split(",")[0].trim() ||
    "unknown";
  const city = decodeURIComponent(h.get("x-vercel-ip-city") || "unknown");
  const region = h.get("x-vercel-ip-country-region") || "?";
  const country = h.get("x-vercel-ip-country") || "?";
  const ua = h.get("user-agent") || "";
  const referer = h.get("referer") || "-";

  console.log(
    `[visit] ${new Date().toISOString()} ip=${ip} city=${city} region=${region} country=${country} path=${request.nextUrl.pathname} ref=${referer} ua="${ua}"`
  );

  return NextResponse.next();
}

// Only page loads, not images, fonts, JS chunks or other static files.
export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:png|jpg|jpeg|gif|svg|webp|ico|pdf|woff2?|ttf|css|js|map|txt|xml)$).*)",
  ],
};
