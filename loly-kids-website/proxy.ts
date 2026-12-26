import { NextRequest, NextResponse } from "next/server";
import createMiddleware from "next-intl/middleware";

import { APIURL } from "./constant/api";
import { routing } from "./i18n/routing";

const intlMiddleware = createMiddleware(routing);

function isTokenExpired(token: string) {
  try {
    const payload = JSON.parse(
      Buffer.from(token.split(".")[1], "base64url").toString()
    );

    if (!payload.exp) return true;

    return payload.exp * 1000 <= Date.now();
  } catch {
    return true;
  }
}

function mergeCookies(
  existingCookieHeader: string,
  setCookieHeaders: string[]
) {
  const cookieMap = new Map<string, string>();

  existingCookieHeader.split(";").forEach((pair) => {
    const [key, ...rest] = pair.trim().split("=");

    if (key) {
      cookieMap.set(key, rest.join("="));
    }
  });

  setCookieHeaders.forEach((setCookie) => {
    const [cookiePair] = setCookie.split(";");
    const [key, ...rest] = cookiePair.trim().split("=");

    if (key) {
      cookieMap.set(key, rest.join("="));
    }
  });

  return Array.from(cookieMap.entries())
    .map(([key, value]) => `${key}=${value}`)
    .join("; ");
}

export default async function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  // Redirect root to Arabic.
  if (pathname === "/") {
    return NextResponse.redirect(new URL("/ar", request.url), 307);
  }

  // Skip refresh for prefetch requests.
  const isPrefetch =
    request.headers.get("next-router-prefetch") === "1" ||
    request.headers.get("purpose") === "prefetch" ||
    request.headers.get("x-middleware-prefetch") === "1";

  if (isPrefetch) {
    return intlMiddleware(request);
  }

  const accessToken = request.cookies.get("loly_access")?.value;
  const refreshToken = request.cookies.get("loly_refresh")?.value;

  // No access token or no refresh token: continue as Guest.
 if (!refreshToken) {
  return intlMiddleware(request);
    }

    if (accessToken && !isTokenExpired(accessToken)) {
      return intlMiddleware(request);
    }


  // Access token expired: try refreshing it.
  try {
    const refreshResponse = await fetch(`${APIURL}auth/refresh/`, {
      method: "POST",
      headers: {
        Cookie: request.headers.get("cookie") ?? "",
      },
      cache: "no-store",
    });

    if (!refreshResponse.ok) {
      return intlMiddleware(request);
    }

    const setCookies = refreshResponse.headers.getSetCookie();

    // Update cookies for the current server-side request.
    const requestHeaders = new Headers(request.headers);

    requestHeaders.set(
      "cookie",
      mergeCookies(request.headers.get("cookie") ?? "", setCookies)
    );

    const updatedRequest = new NextRequest(request.url, {
      headers: requestHeaders,
    });

    const response = intlMiddleware(updatedRequest);

    // Persist refreshed cookies in the browser.
    setCookies.forEach((cookie) => {
      response.headers.append("Set-Cookie", cookie);
    });

    return response;
  } catch (error) {
    console.error("Token refresh failed:", error);

    return intlMiddleware(request);
  }
}

export const config = {
  matcher: ["/((?!api|trpc|_next|_vercel|.*\\..*).*)"],
};