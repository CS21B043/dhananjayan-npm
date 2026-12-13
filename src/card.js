// Plain-text rendering for the terminal. Mirrors packages/dhananjayan-python/src/dhananjayan/_card.py.
const WIDTH = 64;
const color = () => process.stdout.isTTY && !('NO_COLOR' in process.env);
const paint = (code, text) => (color() ? `\x1b[${code}m${text}\x1b[0m` : text);
const accent = (t) => paint('38;5;208', t);
const bold = (t) => paint('1', t);
const dim = (t) => paint('2', t);

export const period = (item) => {
  const start = item.start.slice(0, 4);
  const end = item.end === null ? 'now' : item.end.slice(0, 4);
  return start === end ? start : `${start}–${end}`;
};

const fill = (text, first = '  ', rest = first) => {
  const lines = [];
  let line = first;
  for (const word of text.split(/\s+/)) {
    const prefix = lines.length ? rest : first;
    if (line.length > prefix.length && (line + ' ' + word).length > WIDTH) {
      lines.push(line);
      line = rest + word;
    } else line = line.length > prefix.length ? `${line} ${word}` : prefix + word;
  }
  lines.push(line);
  return lines.join('\n');
};

const strip = (url, prefix) => (url.startsWith(prefix) ? url.slice(prefix.length) : url);

export function card(archive) {
  const p = archive.profile;
  const l = p.links;
  const lines = ['', '  ' + bold(p.name), '  ' + accent(p.headline), fill(p.summary), ''];
  for (const item of archive.experience) {
    const org = item.organization.split(',')[0];
    const role = item.role.split(',')[0];
    lines.push(`  ${dim(period(item).padEnd(9))} ${org} ${dim('·')} ${role}`);
  }
  lines.push(
    '',
    `  ${accent('web')}   ${strip(l.website, 'https://')}`,
    `  ${accent('mail')}  ${strip(l.email, 'mailto:')}`,
    `  ${accent('in')}    ${strip(l.linkedin, 'https://www.')}`,
    `  ${accent('gh')}    ${strip(l.githubPrimary, 'https://')}`,
    '',
    dim('  more: npx dhananjayan work · projects · writing · read <id>'),
    ''
  );
  return lines.join('\n');
}

export function work(archive) {
  const out = [''];
  for (const item of archive.experience) {
    out.push(`  ${accent(period(item))}  ${bold(item.organization)}`);
    out.push(`    ${item.role} ${dim('· ' + item.place)}`);
    out.push(fill(item.summary, '    '));
    for (const h of item.highlights) out.push(fill('• ' + h, '    ', '      '));
    out.push('');
  }
  return out.join('\n');
}

export function projects(items) {
  const out = [''];
  for (const item of items) {
    out.push(`  ${bold(item.name)} ${dim('· ' + item.context)}`);
    out.push(fill(item.summary, '    '));
    const link = item.url ?? item.demo;
    if (link) out.push('    ' + accent(link));
    out.push('');
  }
  return out.join('\n');
}

export function writing(items) {
  const out = [''];
  for (const item of items) {
    out.push(`  ${dim(item.date)}  ${bold(item.title)}`);
    out.push(`              ${dim('npx dhananjayan read ' + item.id)}`);
  }
  out.push('');
  return out.join('\n');
}

export function read(item) {
  const head = `\n  ${bold(item.title)}\n  ${dim(item.date)}\n`;
  if (item.body) {
    const paragraphs = item.body.split('\n\n').map((par) => par.trim()).filter(Boolean).map((par) => fill(par));
    return `${head}\n${paragraphs.join('\n\n')}\n`;
  }
  return `${head}\n${fill(item.summary)}\n\n  ${accent(item.url)}\n`;
}
