const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { test } = require('node:test');
const { createRequire, register } = require('node:module');
const { pathToFileURL } = require('node:url');
const root = process.env.TASK056_SOURCE_PROJECT || path.resolve(__dirname, '../..');
// Optional existing dependency tree: no install, network, or dependency mutation.
const depRoot = process.env.TASK056_DEPENDENCY_PROJECT || root;
const deps = createRequire(path.join(depRoot, 'package.json'));
// next-intl uses the bundler-supported next/server alias; resolve that exact
// official module under Node, without mocking routing or NextResponse.
register('data:text/javascript,' + encodeURIComponent(`
export async function resolve(specifier, context, nextResolve) {
  return nextResolve(specifier === 'next/server' ? 'next/server.js' : specifier, context);
}`), pathToFileURL(__filename));
(async () => {
const intlMiddleware = await import(pathToFileURL(deps.resolve('next-intl/middleware')).href);
const intlRouting = await import(pathToFileURL(deps.resolve('next-intl/routing')).href);
const ts = deps('typescript');
const { NextRequest } = deps('next/server');
function load(relative) {
  const filename = path.join(root, relative);
  const source = fs.readFileSync(filename, 'utf8');
  const code = ts.transpileModule(source, { fileName: filename.replace(/\.mjs$/, '.ts'), compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true } }).outputText;
  const module = { exports: {} };
  const localRequire = (name) => name === 'next-intl/middleware' ? { __esModule: true, ...intlMiddleware } : name === 'next-intl/routing' ? intlRouting : name.startsWith('.') ? load(path.relative(root, path.resolve(path.dirname(filename), name)) + '.ts') : deps(name);
  vm.runInThisContext(`(function(require,module,exports,__filename,__dirname){${code}\n})`, { filename })(localRequire, module, module.exports, filename, path.dirname(filename));
  return module.exports;
}
const { default: proxy, config: proxyConfig } = load('src/proxy.ts');
const { unstable_doesMiddlewareMatch: matches } = deps('next/experimental/testing/server');
test('invite and recovery skip locale routing without excluding similar names', () => {
  for (const url of ['/invite?code=test', '/invite/foo', '/referral-recovery/es', '/referral-recovery/de', '/referral-recovery/fr', '/referral-recovery/en', '/.well-known/apple-app-site-association']) {
    assert.equal(matches({ config: proxyConfig, url }), false, url);
  }
  for (const url of ['/invited', '/referral-recovery-help', '/support', '/apple-app-site-association']) {
    assert.equal(matches({ config: proxyConfig, url }), true, url);
  }
});
test('explicit social cards preserve language and skip experiment cookies', () => {
  for (const prefix of ['', '/en', '/es', '/de', '/fr']) {
    for (const name of ['twitter-image', 'opengraph-image']) {
      const url = prefix + '/' + name;
      assert.equal(matches({ config: proxyConfig, url }), true, url);
      const response = proxy(new NextRequest('https://cojauny.com' + url, {
        headers: { 'accept-language': 'de', cookie: 'cojauny_analytics_consent=granted' }
      }));
      assert.equal(response.headers.get('x-middleware-next'), '1', url);
      assert.equal(response.headers.get('location'), null, url);
      assert.equal(response.headers.get('set-cookie'), null, url);
    }
  }
});
const config = load('next.config.mjs').default;
test('root AASA bypasses locale and cookies with consent granted', () => {
  const request = new NextRequest('https://cojauny.com/apple-app-site-association', {
    headers: { 'accept-language': 'de', cookie: 'cojauny_analytics_consent=granted' }
  });
  const response = proxy(request);
  assert.equal(response.status, 200);
  assert.equal(response.headers.get('x-middleware-next'), '1');
  assert.equal(response.headers.get('location'), null);
  assert.equal(response.headers.get('set-cookie'), null);
});
for (const pathname of ['/support', '/apple-app-site-association-other']) {
  test(`ordinary route ${pathname} keeps real next-intl locale routing`, () => {
    const response = proxy(new NextRequest(`https://cojauny.com${pathname}`, { headers: { 'accept-language': 'de' } }));
    assert.equal(response.status, 307);
    assert.equal(new URL(response.headers.get('location')).pathname, `/de${pathname}`);
  });
}
test('both association paths retain JSON, revalidation and global security headers', async () => {
  const rows = await config.headers();
  for (const source of ['/.well-known/apple-app-site-association', '/apple-app-site-association']) {
    const row = rows.find(row => row.source === source);
    assert.ok(row, source);
    assert.equal(row.headers.find(header => header.key === 'Content-Type')?.value, 'application/json');
    assert.equal(row.headers.find(header => header.key === 'Cache-Control')?.value, 'public, max-age=3600, must-revalidate');
  }
  assert.ok(rows.find(row => row.source === '/:path*').headers.some(header => header.key === 'X-Content-Type-Options' && header.value === 'nosniff'));
});
test('AASA copies agree and preserve approved Apple identity and invitation paths', () => {
  const wellKnown = fs.readFileSync(path.join(root, 'public/.well-known/apple-app-site-association'));
  assert.deepEqual(wellKnown, fs.readFileSync(path.join(root, 'public/apple-app-site-association')));
  const details = JSON.parse(wellKnown).applinks.details;
  assert.equal(details.length, 1);
  assert.deepEqual(details[0].appIDs, ['352HG7A4HX.com.cojauny.app']);
  assert.deepEqual(details[0].components, [{ '/': '/invite', '?': { code: '?*' } }, { '/': '/invite/*' }]);
});
})().catch((error) => { console.error(error); process.exitCode = 1; });
