const dayMs = 86400000;
function daysBetween(start, end) {
  return Math.max(0, (Date.parse(end) - Date.parse(start)) / dayMs);
}
function payable(d, date) {
  const anchor = d.payments?.at(-1)?.date || d.start;
  const interest =
    (d.interest || 0) +
    (anchor && d.rate
      ? Math.round((d.remaining * d.rate * daysBetween(anchor, date)) / 36500)
      : 0);
  return { interest, total: d.remaining + interest };
}
function settle(d, date, amount, post) {
  const { interest, total } = payable(d, date);
  if (!Number.isSafeInteger(amount) || amount <= 0 || amount > total)
    throw Error("Số tiền không hợp lệ");
  const fee = Math.min(interest, amount),
    principal = amount - fee;
  return {
    ...d,
    remaining: d.remaining - principal,
    interest: interest - fee,
    payments: [...(d.payments || []), { date, amount, fee, principal, post }],
  };
}
function monthly(book, month, date) {
  const entries = book.filter(
    (x) => ["Thu", "Chi"].includes(x.kind) && x.day <= date,
  );
  const start = Date.parse(month + "-01");
  const shift = (i) => {
    const t = new Date(start);
    t.setUTCMonth(t.getUTCMonth() + i);
    return t.toISOString().slice(0, 7);
  };
  const daily = new Map(),
    months = new Map();
  let opening = book.find((x) => x.kind === "balance")?.offset || 0;
  for (const x of entries) {
    if (x.day < month + "-01")
      opening += x.kind === "Thu" ? x.amount : -x.amount;
    for (const [map, key] of [
      [daily, x.day],
      [months, x.day.slice(0, 7)],
    ]) {
      if (!map.has(key)) map.set(key, { Thu: 0, Chi: 0 });
      map.get(key)[x.kind] += x.amount;
    }
  }
  const series = Array.from({ length: 12 }, (_, i) => ({
    month: shift(i - 11),
    Thu: 0,
    Chi: 0,
    ...months.get(shift(i - 11)),
  }));
  const days = new Date(Date.parse(shift(1) + "-01") - dayMs).getUTCDate();
  const elapsed =
    month === date.slice(0, 7)
      ? +date.slice(-2)
      : month > date.slice(0, 7)
        ? 0
        : days;
  return { entries, daily, series, start, opening, days, elapsed };
}
if (typeof module !== "undefined")
  module.exports = { payable, settle, monthly };
