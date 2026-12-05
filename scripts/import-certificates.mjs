// Creates the tables (db/schema.sql) and loads certificates from a CSV file.
// Usage: npm run certs:import -- path/to/file.csv
//
// CSV header (UTF-8, comma separated): code,full_name,award,contest,issued_on
//   contest and issued_on (YYYY-MM-DD) may be empty.
// code and full_name must be written exactly as printed on the certificate (capitalization,
// diacritics, spaces, dashes): lookups have to match them character for character.
// Rows whose code already exists are updated, so the file can be re-imported after a fix.
import { readFile } from 'node:fs/promises';
import pg from 'pg';
import { clean } from '../api/_lib/normalize.js';

const REQUIRED = ['code', 'full_name', 'award'];

// Handles quoted fields, "" escapes, and commas / line breaks inside quotes.
function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = '';
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') {
        field += '"';
        i++;
      } else if (c === '"') quoted = false;
      else field += c;
    } else if (c === '"') quoted = true;
    else if (c === ',') {
      row.push(field);
      field = '';
    } else if (c === '\n') {
      row.push(field);
      rows.push(row);
      row = [];
      field = '';
    } else if (c !== '\r') field += c;
  }
  if (field || row.length) rows.push([...row, field]);
  return rows.filter((r) => r.some((v) => v.trim()));
}

const file = process.argv[2];
if (!file) {
  console.error('Usage: npm run certs:import -- path/to/file.csv');
  process.exit(1);
}
if (!process.env.DATABASE_URL) {
  console.error('DATABASE_URL is not set (put it in .env, see .env.example).');
  process.exit(1);
}

const [header, ...lines] = parseCsv((await readFile(file, 'utf8')).replace(/^﻿/, ''));
const columns = header.map((h) => h.trim().toLowerCase());
const missing = REQUIRED.filter((c) => !columns.includes(c));
if (missing.length) {
  console.error(`CSV is missing column(s): ${missing.join(', ')}`);
  process.exit(1);
}

const records = [];
const errors = [];
const seen = new Map();
lines.forEach((line, i) => {
  const lineNo = i + 2;
  const r = Object.fromEntries(columns.map((c, j) => [c, (line[j] ?? '').trim()]));
  const code = clean(r.code);
  const name = clean(r.full_name);
  if (code.length < 4) errors.push(`line ${lineNo}: code "${r.code}" is too short`);
  else if (seen.has(code)) errors.push(`line ${lineNo}: code "${r.code}" repeats line ${seen.get(code)}`);
  if (name.length < 2) errors.push(`line ${lineNo}: full_name "${r.full_name}" is empty`);
  else if (/\s{2,}/.test(name)) errors.push(`line ${lineNo}: full_name "${r.full_name}" has a double space`);
  if (!r.award) errors.push(`line ${lineNo}: award is empty`);
  if (r.issued_on && !/^\d{4}-\d{2}-\d{2}$/.test(r.issued_on)) {
    errors.push(`line ${lineNo}: issued_on "${r.issued_on}" must be YYYY-MM-DD`);
  }
  seen.set(code, lineNo);
  records.push([code, name, r.award, r.contest || null, r.issued_on || null]);
});

if (errors.length) {
  console.error(`Nothing imported. ${errors.length} problem(s):\n  ${errors.join('\n  ')}`);
  process.exit(1);
}

const client = new pg.Client({ connectionString: process.env.DATABASE_URL });
await client.connect();
try {
  await client.query(await readFile(new URL('../db/schema.sql', import.meta.url), 'utf8'));
  await client.query('begin');
  for (const values of records) {
    await client.query(
      `insert into certificates (code, full_name, award, contest, issued_on)
       values ($1, $2, $3, $4, $5)
       on conflict (code) do update set
         full_name = excluded.full_name,
         award = excluded.award,
         contest = excluded.contest,
         issued_on = excluded.issued_on`,
      values,
    );
  }
  await client.query('commit');
  console.log(`Imported ${records.length} certificate(s).`);
} catch (e) {
  await client.query('rollback').catch(() => {});
  console.error(`Import failed, nothing was saved: ${e.message}`);
  process.exitCode = 1;
} finally {
  await client.end();
}
