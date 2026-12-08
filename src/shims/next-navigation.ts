// Stand-in for `next/navigation`. On the server the current pathname comes from
// the request-scoped store set in src/middleware.ts; in the browser from location.
type PathStore = { getStore(): string | undefined };

export function usePathname(): string {
  if (typeof window !== 'undefined') return window.location.pathname;
  const store = (globalThis as { __nafasPathStore?: PathStore }).__nafasPathStore;
  return store?.getStore() ?? '/';
}
