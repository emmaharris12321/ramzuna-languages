interface DatedOpportunity {
  status: string;
  date?: string | null;
  expiresAt?: string | null;
}

// The date-only deadlines use the existing UTC date convention. Explicit expiry
// timestamps take precedence and are honoured down to the minute. No status is
// automatically promoted to Open: the provider must confirm it.
export function opportunityStatus(item: DatedOpportunity, now = new Date()): string {
  if (item.status === 'Unverified' || item.status === 'Closed') return item.status;
  if (item.expiresAt && Date.parse(item.expiresAt) <= now.getTime()) return 'Closed';
  if (item.date && item.date < now.toISOString().slice(0, 10)) return 'Closed';
  return item.status;
}
export function featuredScholarships<T extends DatedOpportunity>(items: readonly T[], now = new Date(), limit = 5): T[] {
  const today = now.toISOString().slice(0, 10);
  return items.filter(i => !!i.date && i.date >= today && !['Closed','Unverified'].includes(opportunityStatus(i, now)))
    .sort((a,b) => (a.date || '').localeCompare(b.date || '')).slice(0, limit);
}
