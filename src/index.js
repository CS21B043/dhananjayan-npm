import { archive } from './generated/archive.js';

const clone = (value) => JSON.parse(JSON.stringify(value));

export const profile = Object.freeze({
  summary: () => clone(archive.profile)
});

export const experience = Object.freeze({
  all: () => clone(archive.experience),
  current: () => clone(archive.experience.find((item) => item.end === null)),
  get: (id) => clone(archive.experience.find((item) => item.id === id) ?? null)
});

export const projects = Object.freeze({
  all: () => clone(archive.projects),
  featured: () => clone(archive.projects.filter((project) => project.featured)),
  get: (id) => clone(archive.projects.find((project) => project.id === id) ?? null)
});

export const writing = Object.freeze({
  list: () => clone([...archive.writing].sort((a, b) => b.date.localeCompare(a.date))),
  read: (id) => clone(archive.writing.find((item) => item.id === id) ?? null)
});

// Kept from the 0.0.x package, refreshed with current content.
export const linkedin = Object.freeze({
  name: archive.profile.name,
  headline: archive.profile.headline,
  location: archive.profile.location,
  skills: ['Rust', 'Go', 'Python', 'C++'],
  profileUrl: archive.profile.links.linkedin,
  avatar: 'https://dhananjayan.com/dhananjayan-sudhakar.jpg',
  about: archive.profile.summary
});
