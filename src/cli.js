#!/usr/bin/env node
import { archive } from './generated/archive.js';
import * as render from './card.js';
import { experience, profile, projects, writing } from './index.js';

const args = process.argv.slice(2);
const asJson = args.includes('--json');
const [command = 'about', id] = args.filter((a) => !a.startsWith('--'));

if (args.includes('--version')) {
  console.log('dhananjayan 1.1.1');
} else if (args.includes('--help') || !['about', 'work', 'projects', 'writing', 'read'].includes(command)) {
  console.log('usage: npx dhananjayan [about | work | projects | writing | read <id>] [--json]');
  process.exitCode = args.includes('--help') ? 0 : 2;
} else if (command === 'read') {
  const item = id ? writing.read(id) : null;
  if (!item) {
    console.error(`No writing called '${id ?? ''}'; see \`npx dhananjayan writing\`.`);
    process.exitCode = 1;
  } else console.log(asJson ? JSON.stringify(item, null, 2) : render.read(item));
} else {
  const payload = { about: profile.summary, work: experience.all, projects: projects.featured, writing: writing.list }[command]();
  if (asJson) console.log(JSON.stringify(payload, null, 2));
  else if (command === 'about') console.log(render.card(archive));
  else if (command === 'work') console.log(render.work(archive));
  else console.log(render[command](payload));
}
