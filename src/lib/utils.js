export function slugify(text = '') {
  return text
    .toString()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function formatMonthYear(dateStr) {
  if (!dateStr) return '';
  const d = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
}

export function formatRange(start, end, isCurrent) {
  const from = formatMonthYear(start);
  const to = isCurrent ? 'Present' : formatMonthYear(end);
  if (!from) return to;
  return to ? `${from} to ${to}` : from;
}

export function friendlyError(err) {
  if (!err) return 'Something went wrong. Please try again.';
  if (err.code === '23505') return 'That value already exists. Choose a different one.';
  if (err.code === '42501' || /row-level security/i.test(err.message || '')) {
    return 'You do not have permission to do that. Sign in with an admin account.';
  }
  return err.message || 'Something went wrong. Please try again.';
}

export function cx(...parts) {
  return parts.filter(Boolean).join(' ');
}
