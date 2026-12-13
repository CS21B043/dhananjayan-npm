import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { archive } from '../src/generated/archive.js';
import { card } from '../src/card.js';
import { experience, profile, projects, writing, linkedin } from '../src/index.js';

test('profile exposes the stable identity and compatibility alias', () => {
  assert.equal(profile.summary().id, 'dhananjayan-sudhakar');
  assert.equal(linkedin.name, profile.summary().name);
  assert.equal(linkedin.headline, 'Senior SDE @ Zscaler');
});

test('experience is newest first with exactly one current role', () => {
  const starts = experience.all().map((item) => item.start);
  assert.deepEqual(starts, [...starts].sort().reverse());
  assert.equal(experience.current().id, 'zscaler');
  assert.equal(experience.all().filter((item) => item.end === null).length, 1);
});

test('featured projects have unique identifiers', () => {
  const identifiers = projects.featured().map((project) => project.id);
  assert.equal(identifiers.length, new Set(identifiers).size);
  assert.ok(identifiers.includes('mini-mcp'));
});

test('writing is returned in reverse chronology', () => {
  const dates = writing.list().map((item) => item.date);
  assert.deepEqual(dates, [...dates].sort().reverse());
});

test('returned content cannot mutate the archive', () => {
  const first = projects.all();
  first[0].name = 'changed';
  assert.notEqual(projects.all()[0].name, 'changed');
});

test('card names the person, role and site, and fits a terminal', () => {
  const text = card(archive);
  for (const needle of ['Dhananjayan Sudhakar', 'Senior SDE @ Zscaler', 'dhananjayan.com']) assert.ok(text.includes(needle));
  for (const line of text.split('\n')) assert.ok(line.length <= 72, line);
});

test('cli prints the card and JSON', () => {
  const cli = new URL('../src/cli.js', import.meta.url).pathname;
  assert.ok(execFileSync('node', [cli], { encoding: 'utf8' }).includes('Senior SDE @ Zscaler'));
  assert.equal(JSON.parse(execFileSync('node', [cli, 'work', '--json'], { encoding: 'utf8' }))[0].id, 'zscaler');
});
