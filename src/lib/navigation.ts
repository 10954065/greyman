/**
 * Whether a navigation link points at the current page. Home matches only
 * itself; every other section also matches its nested pages
 * (e.g. /collections/aura is within /collections).
 */
export function isActivePath(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}
