const R2_PUBLIC_URL = process.env.NEXT_PUBLIC_R2_PUBLIC_URL ?? "";

/**
 * Resolves an image path to either an R2 URL (production) or a local path (dev fallback).
 * Paths should be relative like "/lisbon/PICT0001.jpg" or "/kodak-charmera.png".
 */
export function img(path: string): string {
  if (!R2_PUBLIC_URL) return path;
  const clean = path.startsWith("/") ? path.slice(1) : path;
  return `${R2_PUBLIC_URL}/${clean}`;
}

export function isR2Configured(): boolean {
  return R2_PUBLIC_URL.length > 0;
}
