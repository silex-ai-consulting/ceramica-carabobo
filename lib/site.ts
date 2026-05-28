const DEFAULT_GITHUB_PAGES_BASE_PATH = "/ceramica-carabobo";

function normalizeBasePath(value?: string | null) {
  if (!value || value === "/") {
    return "";
  }

  const trimmed = value.trim();

  if (!trimmed) {
    return "";
  }

  const withLeadingSlash = trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
  return withLeadingSlash.replace(/\/+$/, "");
}

export const siteBasePath = normalizeBasePath(
  process.env.NEXT_PUBLIC_BASE_PATH ??
    (process.env.GITHUB_PAGES === "true" ? DEFAULT_GITHUB_PAGES_BASE_PATH : "")
);

export function withBasePath(path: string) {
  if (!path) {
    return siteBasePath || "/";
  }

  if (/^(?:[a-z]+:)?\/\//i.test(path) || path.startsWith("mailto:") || path.startsWith("tel:")) {
    return path;
  }

  if (!siteBasePath) {
    return path;
  }

  if (path === "/") {
    return siteBasePath || "/";
  }

  if (path.startsWith(siteBasePath)) {
    return path;
  }

  return `${siteBasePath}${path.startsWith("/") ? path : `/${path}`}`;
}

export function toPublicPath(path: string) {
  const resolved = withBasePath(path);

  if (/^(?:[a-z]+:)?\/\//i.test(resolved) || resolved.startsWith("mailto:") || resolved.startsWith("tel:")) {
    return resolved;
  }

  const [hashless, hash = ""] = resolved.split("#", 2);
  const [pathname, query = ""] = hashless.split("?", 2);
  const normalizedPathname = pathname === "/" ? "/" : pathname.endsWith("/") ? pathname : `${pathname}/`;

  let nextPath = normalizedPathname;

  if (query) {
    nextPath += `?${query}`;
  }

  if (hash) {
    nextPath += `#${hash}`;
  }

  return nextPath;
}

export function buildSiteUrl(path = "/") {
  const baseOrigin =
    process.env.GITHUB_PAGES === "true"
      ? "https://silex-ai-consulting.github.io"
      : "https://ceramica-carabobo.com";

  return new URL(toPublicPath(path), baseOrigin).toString();
}
