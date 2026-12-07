export interface AcademicTerm {
  name: string;
  dates?: string;
  tbd?: boolean;
  start?: string;
  end?: string;
}

// Dates are calendar days in the UK, independent of the build machine's timezone.
export function ukDate(now = new Date()): string {
  const parts = new Intl.DateTimeFormat('en-GB', {timeZone: 'Europe/London', year: 'numeric', month: '2-digit', day: '2-digit'}).formatToParts(now);
  const part = (type: string) => parts.find(p => p.type === type)?.value;
  return `${part('year')}-${part('month')}-${part('day')}`;
}
export function termStatus(term: Pick<AcademicTerm, 'start' | 'end' | 'tbd'>, today = ukDate()): string {
  if (term.tbd || !term.start || !term.end) return '';
  if (today < term.start) return 'Upcoming term';
  if (today > term.end) return 'Term completed';
  return 'Current term';
}

export function termDates(term: AcademicTerm): string {
  if (!term.start || !term.end) return term.dates || 'Dates to be announced';
  const start = new Date(`${term.start}T12:00:00Z`);
  const end = new Date(`${term.end}T12:00:00Z`);
  const full = new Intl.DateTimeFormat('en-GB', {day:'numeric', month:'long', year:'numeric', timeZone:'UTC'});
  const short = new Intl.DateTimeFormat('en-GB', {day:'numeric', month:'long', timeZone:'UTC'});
  return `${start.getUTCFullYear() === end.getUTCFullYear() ? short.format(start) : full.format(start)} – ${full.format(end)}`;
}
