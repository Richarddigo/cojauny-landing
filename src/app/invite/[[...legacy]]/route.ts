const invitationInstructions = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Cojauny invitation</title>
  </head>
  <body>
    <main>
      <h1>Cojauny invitation</h1>
      <p>Cojauny is currently available to invited testers. Follow the installation instructions you received, then open your original invitation again.</p>
      <p><a href="/support">Contact Cojauny support about access</a></p>
    </main>
  </body>
</html>`;

export function GET() {
  return new Response(invitationInstructions, {
    headers: {
      'Cache-Control': 'no-store',
      'Content-Security-Policy': "default-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'",
      'Content-Type': 'text/html; charset=utf-8',
      'Referrer-Policy': 'no-referrer',
      'X-Robots-Tag': 'noindex, nofollow',
    },
  });
}
