// Petites fonctions utiles pour les dates (format "AAAA-MM-JJ" comme dans db.json).

// Transforme un objet Date en texte "2026-11-30" (heure locale)
export function toISODate(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

// Date du jour : "2026-11-30"
export function today() {
  return toISODate(new Date());
}

// Ajoute un nombre de jours à une date texte : addDays("2026-11-30", 14) → "2026-12-14"
export function addDays(isoDate, days) {
  const [y, m, d] = isoDate.split('-').map(Number);
  return toISODate(new Date(y, m - 1, d + days));
}

// Nombre de jours entre deux dates texte : daysBetween("2026-11-16", "2026-11-30") → 14
export function daysBetween(fromIso, toIso) {
  const [y1, m1, d1] = fromIso.split('-').map(Number);
  const [y2, m2, d2] = toIso.split('-').map(Number);
  const ms = new Date(y2, m2 - 1, d2) - new Date(y1, m1 - 1, d1);
  return Math.round(ms / (1000 * 60 * 60 * 24));
}

// Affiche une date au format français : "2026-11-30" → "30/11/2026"
export function formatDate(isoDate) {
  if (!isoDate) return '—';
  const [y, m, d] = isoDate.split('-');
  return `${d}/${m}/${y}`;
}
