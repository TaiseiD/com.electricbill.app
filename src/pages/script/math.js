function sorted() {
  return [...bills].sort((a, b) => a.date.localeCompare(b.date));
}

/* =========================
   DAILY DERIVATIVE  ΔB / Δt
========================= */
function dailyDerivative() {
  const s = sorted();
  if (s.length < 2) return 0;

  const last = s[s.length - 1];
  const prev = s[s.length - 2];

  const days =
    (new Date(last.date) - new Date(prev.date)) / (1000 * 60 * 60 * 24);

  if (days === 0) return 0;

  return (last.amount - prev.amount) / days;
}

/* =========================
   MONTHLY AGGREGATION
========================= */
function monthly() {
  const map = {};

  bills.forEach((b) => {
    const m = b.date.slice(0, 7);
    map[m] = (map[m] || 0) + b.amount;
  });

  return Object.entries(map)
    .map(([m, v]) => ({ month: m, total: v }))
    .sort((a, b) => a.month.localeCompare(b.month));
}

/* =========================
   SECOND DERIVATIVE
========================= */
function acceleration() {
  const m = monthly();
  if (m.length < 3) return 0;

  const n = m.length;
  const d1 = m[n - 2].total - m[n - 3].total;
  const d2 = m[n - 1].total - m[n - 2].total;

  return d2 - d1;
}

/* =========================
   FORECAST (3-month avg)
========================= */
function forecast() {
  const m = monthly();
  if (!m.length) return 0;

  const last3 = m.slice(-3);
  const avg = last3.reduce((s, x) => s + x.total, 0) / last3.length;

  return Math.max(0, avg);
}

/* =========================
   RISK ANALYSIS
========================= */
function risk() {
  const m = monthly();
  if (m.length < 2) return "LOW";

  const avg = m.reduce((s, x) => s + x.total, 0) / m.length;
  const last = m[m.length - 1].total;

  if (last > avg * 1.2) return "HIGH ⚠";
  if (last > avg) return "MEDIUM";
  return "LOW";
}
