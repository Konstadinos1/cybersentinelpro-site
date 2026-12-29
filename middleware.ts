import { NextResponse, type NextRequest } from "next/server";
import {
  DEFAULT_LOCALE,
  isLocale,
  LAB_PATHS,
  LOCALE_COOKIE,
  localeFromAcceptLanguage,
  PRIVACY_PATHS,
  type Locale,
} from "./src/i18n/config";

/** `/` -> `/fr` or `/en` by cookie, then Accept-Language, then French (SPEC §4). */
function redirectToLocale(request: NextRequest): NextResponse {
  const cookieLocale = request.cookies.get(LOCALE_COOKIE)?.value;
  const locale = isLocale(cookieLocale)
    ? cookieLocale
    : (localeFromAcceptLanguage(request.headers.get("accept-language")) ?? DEFAULT_LOCALE);
  const url = request.nextUrl.clone();
  url.pathname = `/${locale}`;
  return NextResponse.redirect(url, 307);
}

/** Canonical slugs of each localised page, with its route folder (the English slug). */
const LOCALISED_PAGES: ReadonlyArray<readonly [Record<Locale, string>, string]> = [
  [PRIVACY_PATHS, "privacy"],
  [LAB_PATHS, "lab"],
];

/** Serves the French slug from the route folder; the reverse pairs redirect to the canonical slug. */
function serveLocalisedPage(
  request: NextRequest,
  pathname: string,
  canonical: Record<Locale, string>,
  folder: string,
): NextResponse | null {
  const frenchSlug = canonical.fr.split("/").pop() ?? "";
  const isReversePair = pathname === `/fr/${folder}` || pathname === `/en/${frenchSlug}`;
  if (pathname !== canonical.fr && !isReversePair) return null;
  const url = request.nextUrl.clone();
  if (!isReversePair) {
    url.pathname = `/fr/${folder}`;
    return NextResponse.rewrite(url);
  }
  url.pathname = pathname.startsWith("/fr") ? canonical.fr : canonical.en;
  return NextResponse.redirect(url, 308);
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (pathname === "/") return redirectToLocale(request);

  for (const [canonical, folder] of LOCALISED_PAGES) {
    const response = serveLocalisedPage(request, pathname, canonical, folder);
    if (response) return response;
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/fr/:path*", "/en/:path*"],
};
