// Keep the article catalogue out of the proxy bundle. The locale-detection
// browser test checks these exceptions against the published posts.
export const untranslatedBlogPaths: ReadonlySet<string> = new Set([
  '/blog/shared-transfer-london-heathrow',
  '/es/blog/traslado-compartido-madrid-barajas',
  '/de/blog/geteilter-transfer-frankfurt',
  '/fr/blog/transfert-partage-paris-cdg',
]);
