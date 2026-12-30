// Reads the public activity squares of my GitHub profile and keeps the last 30 days and the year's total in
// src/data/activity.json. The deploy runs it every day. If GitHub doesn't answer, the last file stays.
import { readFile, writeFile } from 'node:fs/promises';

const FILE = new URL('../src/data/activity.json', import.meta.url);
const USER = 'aimenAlt';

export function read(html) {
  const counts = new Map();
  for (const [, id, text] of html.matchAll(/<tool-tip[^>]*\bfor="([^"]+)"[^>]*>([^<]*)</g)) {
    const n = /^([\d,]+) contribution/.exec(text.trim());
    counts.set(id, n ? Number(n[1].replace(/,/g, '')) : 0);
  }
  const days = [];
  for (const [cell] of html.matchAll(/<td[^>]*\bdata-date="[^"]+"[^>]*>/g)) {
    const at = (name) => new RegExp(`\\b${name}="([^"]*)"`).exec(cell)?.[1];
    days.push({ date: at('data-date'), count: counts.get(at('id')) ?? 0 });
  }
  days.sort((a, b) => (a.date < b.date ? -1 : 1));
  while (days.length && days.at(-1).count === 0 && days.at(-1).date >= new Date().toISOString().slice(0, 10)) days.pop(); // today, before anything happened
  const year = /([\d,]+)\s+contributions?\s+in the last year/.exec(html.replace(/\s+/g, ' '));
  if (days.length < 300 || !year) throw new Error('the page looks different from what this script knows');
  const last = days.slice(-30);
  return {
    until: last.at(-1).date,
    days: last.map((day) => day.count),
    month: last.reduce((sum, day) => sum + day.count, 0),
    year: Number(year[1].replace(/,/g, ''))
  };
}

if (process.argv[1]?.endsWith('activity.mjs')) {
  try {
    const answer = await fetch(`https://github.com/users/${USER}/contributions`, { signal: AbortSignal.timeout(20000) });
    if (!answer.ok) throw new Error(`GitHub answered ${answer.status}`);
    const now = read(await answer.text());
    await writeFile(FILE, `${JSON.stringify(now)}\n`);
    console.log('activity', now);
  } catch (error) {
    console.warn(`activity: kept the last numbers (${error.message})`, (await readFile(FILE, 'utf8')).trim());
  }
}
