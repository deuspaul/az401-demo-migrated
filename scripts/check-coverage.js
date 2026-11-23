// Fails (exit 1) when total line coverage is below the value in coverage-threshold.txt.
const fs = require('node:fs');
const threshold = Number(fs.readFileSync('coverage-threshold.txt', 'utf8').trim());
const pct = JSON.parse(fs.readFileSync('coverage/coverage-summary.json', 'utf8')).total.lines.pct;
console.log(`Line coverage ${pct}% (threshold ${threshold}%)`);
if (pct < threshold) { console.error(`Coverage gate FAILED: ${pct}% < ${threshold}%`); process.exit(1); }
