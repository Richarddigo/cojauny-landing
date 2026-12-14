import { writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';
import { textContent } from 'domutils';
import { parseHtml } from './html-document';

const OUTPUT_DIR = path.join(process.cwd(), 'docs');
const OUTPUT_FILE = path.join(OUTPUT_DIR, 'extracted-content.json');

async function getHtmlFromEnv(): Promise<string | null> {
  const html = process.env.CURRENT_SITE_HTML;
  if (html && html.trim().length > 0) {
    return html;
  }
  return null;
}

async function fetchCurrentSite(): Promise<string | null> {
  const url = process.env.CURRENT_SITE_URL;
  if (!url) {
    return null;
  }
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    return await response.text();
  } catch {
    return null;
  }
}

function extractContent(html: string) {
  const document = parseHtml(html);
  const title = textContent(document.first('title')?.children ?? []);
  const metaDescription = document.first('meta[name="description"]')?.attribs.content ?? '';
  const heroHeading = textContent(document.first('h1')?.children ?? []);
  const heroParagraph = textContent(document.first('p')?.children ?? []);

  const links = document.all('a').map((el, position) => ({
    position,
    text: textContent(el).trim(),
    href: el.attribs.href ?? ''
  }));
  const images = document.all('img').map((el, position) => ({
    position,
    alt: el.attribs.alt ?? '',
    src: el.attribs.src ?? ''
  }));

  return {
    retrievedAt: new Date().toISOString(),
    title,
    metaDescription,
    hero: {
      heading: heroHeading,
      paragraph: heroParagraph
    },
    links,
    images,
    rawHtmlLength: html.length
  };
}

async function main() {
  const html = (await fetchCurrentSite()) ?? (await getHtmlFromEnv());

  if (!html) {
    return;
  }

  const content = extractContent(html);
  await mkdir(OUTPUT_DIR, { recursive: true });
  await writeFile(OUTPUT_FILE, JSON.stringify(content, null, 2), 'utf-8');
}

main().catch(() => {
  process.exit(1);
});
