#!/usr/bin/env node
// Dependency-free validator for data/reports.json.
// Runs locally and in CI (no npm install needed). Mirrors data/reports.schema.json.
import { readFileSync } from 'node:fs';

const TASKS = ['coding', 'data', 'research', 'general', 'computer-use'];
const OSES = ['macos', 'windows', 'linux', null];
const PATH = 'data/reports.json';

let data;
try {
  data = JSON.parse(readFileSync(PATH, 'utf8'));
} catch (e) {
  console.error(`✗ cannot read/parse ${PATH}: ${e.message}`);
  process.exit(1);
}
if (!Array.isArray(data)) {
  console.error('✗ reports.json must be a JSON array of report objects');
  process.exit(1);
}

const errors = [];
const isStr = (v) => typeof v === 'string' && v.length > 0;
const isNumOrNull = (v) => v === null || (typeof v === 'number' && Number.isFinite(v));

data.forEach((r, i) => {
  const at = `report[${i}]`;
  if (typeof r !== 'object' || r === null) { errors.push(`${at}: not an object`); return; }

  if (!r.machine || typeof r.machine !== 'object') errors.push(`${at}.machine: required object`);
  else {
    if (!isNumOrNull(r.machine.ram_gb)) errors.push(`${at}.machine.ram_gb: number or null`);
    if (r.machine.os !== undefined && !OSES.includes(r.machine.os)) errors.push(`${at}.machine.os: macos|windows|linux|null`);
  }

  if (!r.model || !isStr(r.model.id)) errors.push(`${at}.model.id: required non-empty string`);

  if (!TASKS.includes(r.task)) errors.push(`${at}.task: must be one of ${TASKS.join(', ')}`);

  if (!r.harness || !isStr(r.harness.name)) errors.push(`${at}.harness.name: required non-empty string`);

  if (!r.metrics || typeof r.metrics !== 'object') errors.push(`${at}.metrics: required object`);
  else {
    if (!isNumOrNull(r.metrics.decode_tok_s)) errors.push(`${at}.metrics.decode_tok_s: number or null`);
    if (typeof r.metrics.decode_tok_s === 'number' && r.metrics.decode_tok_s < 0) errors.push(`${at}.metrics.decode_tok_s: must be >= 0`);
    const s = r.metrics.success;
    if (!(s === null || s === undefined || (Number.isInteger(s) && s >= 1 && s <= 5))) errors.push(`${at}.metrics.success: integer 1-5 or null`);
  }

  if (!r.source || typeof r.source !== 'object') errors.push(`${at}.source: required object`);
  else if (r.source.date != null && !/^\d{4}-\d{2}-\d{2}$/.test(r.source.date)) errors.push(`${at}.source.date: must be YYYY-MM-DD`);
});

if (errors.length) {
  console.error(`✗ ${errors.length} validation error(s) in ${PATH}:`);
  errors.forEach((e) => console.error('  - ' + e));
  process.exit(1);
}
console.log(`✓ ${data.length} report(s) valid`);
