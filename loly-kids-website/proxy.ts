import { NextRequest, NextResponse } from 'next/server';
import { APIURL } from './constant/api';

function isTokenExpired(token: string) {
  try {
    const payload = JSON.parse(
      Buffer.from(token.split('.')[1], 'base64url').toString()
    );
    return !payload.exp || payload.exp * 1000 <= Date.now();
  } catch {
    return true;
  }
}

function redirectToLogin(request: NextRequest) {
  return NextResponse.redirect(new URL('/login', request.url));
}

function mergeCookies(cookieHeader: string, setCookies: string[]) {
  const map = new Map<string, string>();

  [...cookieHeader.split(';'), ...setCookies.map((c) => c.split(';')[0])].forEach(
    (pair) => {
      const [key, ...rest] = pair.trim().split('=');
      if (key) map.set(key, rest.join('='));
    }
  );

  return Array.from(map, ([key, value]) => `${key}=${value}`).join('; ');
}

export default async function proxy(request: NextRequest) {
  const isPrefetch =
    request.headers.get('next-router-prefetch') === '1' ||
    request.headers.get('purpose') === 'prefetch';

  if (isPrefetch) return NextResponse.next();

  const jwt = request.cookies.get('loly_access')?.value;
  const refreshToken = request.cookies.get('loly_refresh')?.value;
  console.log("jwt",jwt)
  console.log("refreshToken",refreshToken)

  if (jwt && !isTokenExpired(jwt)) return NextResponse.next();
  if (!refreshToken) return redirectToLogin(request);

  try {
    const res = await fetch(`${APIURL}auth/refresh/`, {
      method: 'POST',
      headers: { Cookie: request.headers.get('cookie') ?? '' },
      cache: 'no-store',
    });

    if (!res.ok) return redirectToLogin(request);

    const setCookies = res.headers.getSetCookie();

    // so Server Components see the new token in this same request
    const headers = new Headers(request.headers);
    headers.set('cookie', mergeCookies(headers.get('cookie') ?? '', setCookies));

    const response = NextResponse.next({ request: { headers } });

    // save the new cookies in the browser
    setCookies.forEach((c) => response.headers.append('Set-Cookie', c));

    return response;
  } catch {
    return redirectToLogin(request);
  }
}

export const config = {
  matcher: ['/account/:path*','/admin/:path*'],
};