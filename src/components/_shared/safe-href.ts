const SAFE_URL_PROTOCOLS = new Set(["http:", "https:", "mailto:", "tel:"]);

/**
 * Validates navigation `href` values against safe URL schemes so untrusted
 * config items cannot inject `javascript:`, `vbscript:`, or `data:` URLs.
 * Relative paths (`/`, `./`, `../`, `#`, `?`) pass through unchanged.
 */
export function sanitizeHref(href: string | undefined): string | undefined {
  if (!href) return href;
  const trimmed = href.trim();
  if (!trimmed) return undefined;
  if (
    trimmed.startsWith("/") ||
    trimmed.startsWith("./") ||
    trimmed.startsWith("../") ||
    trimmed.startsWith("#") ||
    trimmed.startsWith("?")
  ) {
    return href;
  }
  try {
    const parsed = new URL(trimmed, "https://example.invalid");
    if (SAFE_URL_PROTOCOLS.has(parsed.protocol)) {
      return href;
    }
    return undefined;
  } catch {
    return undefined;
  }
}
