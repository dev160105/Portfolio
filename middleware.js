import { NextResponse } from "next/server";

// Logs one line per page visit (search Vercel logs for "[visit]") and, when an
// Upstash Redis database is connected to the project, also saves each visit
// for 7 days in the sorted set "visits" (score = timestamp in ms).
const KEEP_MS = 7 * 24 * 60 * 60 * 1000;

const REDIS_URL =
  process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const REDIS_TOKEN =
  process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;

async function saveVisit(visit) {
  if (!REDIS_URL || !REDIS_TOKEN) return;
  const now = Date.now();
  try {
    await fetch(`${REDIS_URL}/pipeline`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${REDIS_TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify([
        ["ZADD", "visits", String(now), JSON.stringify(visit)],
        ["ZREMRANGEBYSCORE", "visits", "0", String(now - KEEP_MS)],
      ]),
    });
  } catch (err) {
    console.error("[visit] redis save failed", err);
  }
}

export function middleware(request, event) {
  const h = request.headers;
  const visit = {
    t: new Date().toISOString(),
    ip:
      h.get("x-real-ip") ||
      (h.get("x-forwarded-for") || "").split(",")[0].trim() ||
      "unknown",
    city: decodeURIComponent(h.get("x-vercel-ip-city") || "unknown"),
    region: h.get("x-vercel-ip-country-region") || "?",
    country: h.get("x-vercel-ip-country") || "?",
    path: request.nextUrl.pathname,
    ref: h.get("referer") || "-",
    ua: h.get("user-agent") || "",
  };

  console.log(
    `[visit] ${visit.t} ip=${visit.ip} city=${visit.city} region=${visit.region} country=${visit.country} path=${visit.path} ref=${visit.ref} ua="${visit.ua}"`
  );

  event.waitUntil(saveVisit(visit));
  return NextResponse.next();
}

// Only page loads, not images, fonts, JS chunks or other static files.
export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:png|jpg|jpeg|gif|svg|webp|ico|pdf|woff2?|ttf|css|js|map|txt|xml)$).*)",
  ],
};
