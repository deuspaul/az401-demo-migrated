// PLACEHOLDER SAMPLE — not the final course app
const { slugify } = require('../packages/demo-utils');

const ITEMS = [
  { id: 1, name: 'Pipeline Starter Kit', price: 0 },
  { id: 2, name: 'Bicep Template Pack', price: 12.5 },
  { id: 3, name: 'Release Gate Checklist', price: 4 },
  { id: 4, name: 'Observability Workbook', price: 9.99 }
].map((i) => ({ ...i, slug: slugify(i.name) }));

function listItems(limit) {
  const n = Number.parseInt(limit, 10);
  // KNOWN BUG (seeded Bug work item): limit=0 should return 400, but `!n` treats 0 as "no limit".
  if (!n) return ITEMS;
  return ITEMS.slice(0, n);
}

function getItem(id) {
  return ITEMS.find((i) => i.id === Number(id)) || null;
}

module.exports = { listItems, getItem, ITEMS };
