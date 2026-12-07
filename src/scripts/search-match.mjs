// Accent-insensitive, multiword matching. No network or tracking is involved.
export function normalizeSearch(value) {
  return String(value ?? '').normalize('NFKD').replace(/[\u0300-\u036f\u064b-\u065f\u0670]/g, '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
}
export function rankSearch(entry, query) {
  const q = normalizeSearch(query);
  if (!q) return 1;
  const title = normalizeSearch(entry.title);
  const category = normalizeSearch(entry.category);
  const text = normalizeSearch(`${entry.title} ${entry.description} ${entry.keywords} ${entry.category}`);
  const terms = q.split(' ');
  if (!terms.every(term => text.includes(term))) return 0;
  return 1 + (title === q ? 100 : title.includes(q) ? 45 : 0) + terms.reduce((n, term) => n + (title.includes(term) ? 8 : category.includes(term) ? 3 : 1), 0);
}
