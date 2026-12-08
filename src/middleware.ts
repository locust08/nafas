import { AsyncLocalStorage } from 'node:async_hooks';
import { defineMiddleware } from 'astro:middleware';

// React components written for Next.js call usePathname() during SSR.
// Keep the request pathname in an async-local store the shim can read.
const store = new AsyncLocalStorage<string>();
(globalThis as { __nafasPathStore?: AsyncLocalStorage<string> }).__nafasPathStore = store;

export const onRequest = defineMiddleware((context, next) => store.run(context.url.pathname, next));
