// Run with node --test tests/power-bi.test.mjs after npm ci.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createServer } from 'vite';

const vite = await createServer({ server: { middlewareMode: true, hmr: false }, appType: 'custom', optimizeDeps: { noDiscovery: true } });
const load = path => vite.ssrLoadModule('/src/' + path);
const { POWER_BI_LAB: tasks } = await load('data/powerBiLab.ts');
const { TRACK2_MODULES } = await load('data/track2Modules.ts');
const { TRACK2_QUESTIONS } = await load('data/track2Questions.ts');
const { readResult } = await load('components/PowerBiLab.tsx');
const storage = await load('utils/storage.ts');
await vite.close();

function csv(name) {
  const raw = readFileSync('public/nile/' + name + '.csv', 'utf8');
  assert.ok(!raw.includes('"'), 'The exercise files use simple unquoted fields');
  const [first, ...lines] = raw.trimEnd().split(/\r?\n/);
  const fields = first.split(',');
  return lines.map(line => {
    const values = line.split(',');
    assert.equal(values.length, fields.length);
    return Object.fromEntries(fields.map((field, i) => [field, values[i]]));
  });
}

test('Each PDF lesson has exactly one workshop and each module has six practice questions', () => {
  const sections = TRACK2_MODULES.filter(m => m.group === 'power-bi');
  assert.equal(sections.length, 4);
  assert.deepEqual(sections.flatMap(m => m.sections.map(s => s.id)), tasks.map(t => t.id));
  assert.equal(new Set(tasks.map(t => t.id)).size, 11);
  assert.equal(TRACK2_QUESTIONS.length, 60);
  assert.equal(new Set(TRACK2_QUESTIONS.map(q => q.id)).size, 60);
  for (const m of sections) {
    const bank = TRACK2_QUESTIONS.filter(q => q.moduleId === m.id);
    assert.equal(bank.length, 6);
    for (const q of bank) {
      assert.match(q.id, /^lotus-/);
      assert.equal(q.options.filter(o => o.id === q.correctOptionId).length, 1);
    }
  }
});

test('All checkpoint answers are reproducible from the download files', () => {
  const rows = csv('Traffic'), channels = csv('Channels');
  const keys = new Set(channels.map(c => c.ChannelID));
  assert.equal(rows.length, 300);
  assert.equal(channels.length, keys.size);
  assert.ok(rows.every(r => keys.has(r.ChannelID) && !('CustomerID' in r)));
  const device = r => r.DeviceType.trim().toUpperCase().replace(/^MOB$/, 'MOBILE');
  const mobile = rows.filter(r => device(r) === 'MOBILE');
  const sum = items => items.reduce((n, r) => n + Number(r.Sessions), 0);
  const google = items => items.filter(r => r.ChannelID === channels.find(c => c.ChannelName === 'google ads').ChannelID);
  const months = Array(12).fill(0);
  for (const r of rows) {
    const month = Number(r.Date.split(/[-/]/)[1]);
    assert.ok(month >= 1 && month <= 12);
    months[month-1] += Number(r.Sessions);
  }
  assert.deepEqual(tasks[8].monthlySessions, months.slice(0, 10));
  const bounce = sum(mobile.filter(r => ['1','Y','TRUE'].includes(r.BounceFlag)));
  assert.deepEqual(tasks.map(t => t.expected), [
    rows.filter(r => !r.DeviceType.trim()).length, mobile.length,
    sum(rows.filter(r => +r.TrafficID <= 150)) + sum(rows.filter(r => +r.TrafficID > 150)),
    keys.size, sum(google(rows)), months[0], sum(mobile), +(bounce / sum(mobile) * 100).toFixed(2),
    Math.max(...months), sum(rows) - sum(mobile), sum(google(mobile)),
  ]);
});

test('Arabic and English results use the same numeric scale', () => {
  assert.equal(readResult('٤٢٫٢٢٪', true), 42.22);
  assert.equal(readResult('42,22%', true), 42.22);
  assert.equal(readResult('٢٬٤٤١', false), 2441);
  for (const bad of ['', '2,44', '8abc', '12%', '8.1']) assert.ok(Number.isNaN(readResult(bad, false)));
});

test('Workshop progress survives a phone sync and keeps old progress separate', () => {
  const id = tasks[0].id;
  const saved = { ...storage.DEFAULT_PROGRESS, powerBiLab: {current:id, done:[id], checks:{[id]:[0,1]}} };
  const restored = storage.decodeSyncCode(storage.encodeSyncCode(saved));
  assert.deepEqual(restored.powerBiLab, saved.powerBiLab);
  const next = storage.mergeProgress({...storage.DEFAULT_PROGRESS, solvedQuestions:['t2-q37']}, restored);
  assert.deepEqual(next.powerBiLab.done, [id]);
  assert.ok(!TRACK2_QUESTIONS.some(q => next.solvedQuestions.includes(q.id)));
});
