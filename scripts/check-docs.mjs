import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, isAbsolute, join, relative, resolve, sep } from 'node:path';

const root = process.cwd();
const issues = [];
const read = (file) => readFileSync(file, 'utf8');
const isMarkdown = (file) => /\.mdx?$/i.test(file);

function activeDocs(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const file = join(directory, entry.name);
    if (entry.isDirectory() && entry.name !== 'backups') return activeDocs(file);
    return entry.isFile() && isMarkdown(entry.name) ? [file] : [];
  });
}

function markdownProse(source) {
  return source.replace(/^ {0,3}(`{3,}|~{3,})[^\n]*\n[\s\S]*?^ {0,3}\1[^\S\n]*\r?$/gm, '');
}

function markdownAnchors(source) {
  const slugs = new Set();
  for (const [, heading] of source.matchAll(/^ {0,3}#{1,6}[ \t]+(.+?)\s*#*\s*$/gm)) {
    const base = heading.trim().toLowerCase().replace(/[^\p{L}\p{N}\p{M} _-]/gu, '').replaceAll(' ', '-');
    let slug = base;
    for (let suffix = 1; slugs.has(slug); suffix++) slug = `${base}-${suffix}`;
    slugs.add(slug);
  }
  for (const [, tag, attributes] of source.matchAll(/<([a-z][\w-]*)\b([^<>]*)>/gi)) {
    for (const [, attribute, doubleQuoted, singleQuoted, bare] of attributes.matchAll(/\s(id|name)\s*=\s*(?:"([^"]+)"|'([^']+)'|([^\s"'=<>`]+))/gi)) {
      if (attribute.toLowerCase() === 'id' || tag.toLowerCase() === 'a') slugs.add(doubleQuoted ?? singleQuoted ?? bare);
    }
  }
  return slugs;
}

function checkLink(file, destination) {
  if (/^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(destination)) return;
  const [path, fragment] = destination.split('#', 2);
  try {
    const href = decodeURIComponent(path.split('?')[0]);
    const base = href.startsWith('/') ? root : dirname(file);
    const target = href ? resolve(base, href.replace(/^\//, '')) : resolve(file);
    const location = relative(root, target);
    if (isAbsolute(location) || location === '..' || location.startsWith(`..${sep}`) || !existsSync(target)) {
      issues.push(`${file}: broken local link ${destination}`);
    } else if (fragment && isMarkdown(target) && !markdownAnchors(markdownProse(read(target))).has(decodeURIComponent(fragment))) {
      issues.push(`${file}: missing anchor for ${destination}`);
    }
  } catch (error) {
    if (!(error instanceof URIError)) throw error;
    issues.push(`${file}: invalid link encoding in ${destination}`);
  }
}

function checkScriptFiles(label, source) {
  for (const [, file] of source.matchAll(/\b(?:node|tsx)[ \t]+(?:\.\/)?(scripts\/[\w./-]+)(?=$|[\s`;&|])/g)) {
    if (!existsSync(file)) issues.push(`${label}: missing script file ${file}`);
  }
}

function isManualWorkflow(source) {
  // Inspect the versioned trigger block. Inputs can have arbitrary names,
  // so only keys at the event indentation count as triggers.
  const lines = source.split(/\r?\n/).map((line) => line.replace(/[ \t]+#.*$/, ''))
    .filter((line) => line.trim() && !line.trimStart().startsWith('#'));
  const eventKey = /^(?:on|'on'|"on"):[ \t]*(.*)$/;
  const eventLines = lines.filter((line) => eventKey.test(line));
  if (eventLines.length !== 1) return false;
  const inline = eventLines[0].match(eventKey)[1].trim();
  if (inline) {
    const trigger = inline.replace(/^\[\s*(.*?)\s*\]$/, '$1');
    return /^(?:workflow_dispatch|'workflow_dispatch'|"workflow_dispatch")$/.test(trigger);
  }

  const after = lines.slice(lines.indexOf(eventLines[0]) + 1);
  const end = after.findIndex((line) => !line.startsWith(' '));
  const block = end < 0 ? after : after.slice(0, end);
  const indent = block[0]?.match(/^ +/)?.[0].length;
  const events = block.filter((line) => line.match(/^ +/)?.[0].length === indent);
  return events.length === 1 && /^(?:workflow_dispatch|'workflow_dispatch'|"workflow_dispatch"):(?:[ \t]|$)/.test(events[0].trimStart());
}

const docs = [
  'AGENTS.md',
  'README.md',
  'SECURITY.md',
  'src/content/blog/templates/post-template.mdx',
  ...activeDocs('docs'),
];
const { scripts } = JSON.parse(read('package.json'));
for (const file of docs) {
  const source = read(file);
  const prose = markdownProse(source);
  for (const [, angle, bare] of prose.matchAll(/!?\[[^\]\n]*\]\(\s*(?:<([^>\n]+)>|([^\s)]+))/g)) checkLink(file, angle ?? bare);
  for (const [, angle, bare] of prose.matchAll(/^ {0,3}\[[^\]\n]+\]:[ \t]*(?:<([^>\n]+)>|(\S+))/gm)) checkLink(file, angle ?? bare);
  for (const [, script] of source.matchAll(/\bnpm[ \t]+run[ \t]+([\w:.-]+)/g)) {
    if (!Object.hasOwn(scripts, script)) issues.push(`${file}: unknown npm script ${script}`);
  }
  checkScriptFiles(file, source);
}
for (const [script, command] of Object.entries(scripts)) checkScriptFiles(`package.json ${script}`, command);

const workflows = readdirSync('.github/workflows').filter((file) => /\.ya?ml$/i.test(file));
for (const name of workflows) {
  const file = join('.github/workflows', name);
  if (!isManualWorkflow(read(file))) issues.push(`${file}: expected only workflow_dispatch`);
}
if (JSON.parse(read('vercel.json')).git?.deploymentEnabled !== false) {
  issues.push('vercel.json: expected Git deployments to be disabled');
}

if (issues.length) {
  console.error(issues.join('\n'));
  process.exitCode = 1;
} else {
  console.log(`Checked ${docs.length} active documents, ${workflows.length} workflow triggers and Vercel Git configuration.`);
}
