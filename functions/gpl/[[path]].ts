// Cloudflare Pages Function — any request under /gpl/
//
// /gpl/* were spam pages (pirated WordPress themes/plugins) injected into the
// old WordPress site. They never existed on the Astro site. Return 410 Gone so
// Google drops them faster than it would with a plain 404.

export const onRequest = (): Response =>
  new Response("410 Gone", {
    status: 410,
    headers: {
      "content-type": "text/plain; charset=utf-8",
      "x-robots-tag": "noindex",
      "cache-control": "public, max-age=86400",
    },
  });
