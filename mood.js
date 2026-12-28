const medals = {
  coin: ["◉", "First Coin", "Ghi giao dịch đầu tiên."],
  debt: ["⚔", "Debt Slayer", "Trả hết một khoản nợ."],
  diamond: [
    "◇",
    "Diamond Hands",
    "Thu lớn hơn chi trong 3 tháng liên tiếp đã kết thúc.",
  ],
  day: ["☾", "No Spend Day", "Xác nhận một ngày không chi tiêu."],
  wish: [
    "★",
    "Wishlist Conqueror",
    "Để dành đủ tiền hoặc mua một món trong Wishlist.",
  ],
  million: [
    "♛",
    "Millionaire",
    "Dành dụm 1 triệu trong Wishlist hoặc tích lũy 1 triệu từ thu trừ chi.",
  ],
};
function evaluateMood(book, date, balance) {
  const month = date.slice(0, 7);
  const plan = book.find((x) => x.kind === "plan") || { limit: 0, target: 0 };
  const earned = new Set(
    book
      .filter((x) => x.kind === "badge" && Object.hasOwn(medals, x.code))
      .map((x) => x.code),
  );
  const months = new Map();
  let spent = 0,
    net = 0,
    saved = 0;
  const yesterday = new Date(Date.parse(date) - 86400000)
    .toISOString()
    .slice(0, 10);
  let canConfirm = !earned.has("day");
  for (const x of book) {
    if (x.kind === "wish") {
      saved += x.saved;
      if (x.saved >= x.cost) earned.add("wish");
    }
    if (!["Thu", "Chi"].includes(x.kind) || x.day > date) continue;
    earned.add("coin");
    const key = x.day.slice(0, 7);
    const delta = x.kind === "Thu" ? x.amount : -x.amount;
    net += delta;
    months.set(key, (months.get(key) || 0) + delta);
    if (x.kind === "Chi") {
      if (key === month) spent += x.amount;
      if (x.day === yesterday) canConfirm = false;
      if (x.sub === "Wishlist") earned.add("wish");
    }
  }
  if (Math.max(net, saved) >= 1000000) earned.add("million");
  let last = -2,
    streak = 0;
  for (const key of [...months.keys()].sort()) {
    if (key >= month || months.get(key) <= 0) continue;
    const [y, m] = key.split("-").map(Number),
      index = y * 12 + m;
    streak = index === last + 1 ? streak + 1 : 1;
    last = index;
    if (streak >= 3) earned.add("diamond");
  }
  const surplus = months.get(month) || 0;
  let state = "neutral";
  if (balance < 0) state = "skull";
  else if (plan.limit && spent > plan.limit) state = "devil";
  else if (plan.target && surplus >= plan.target) state = "angel";
  else if (plan.limit && spent >= 0.8 * plan.limit) state = "neutral";
  else if (plan.limit) state = "cool";
  return { state, earned, spent, surplus, plan, canConfirm, yesterday };
}
function preserveBadges(next, previous, date) {
  const earned = evaluateMood(next, date, 0).earned;
  for (const code of evaluateMood(previous, date, 0).earned) earned.add(code);
  const ids = new Set(next.map((x) => x.id));
  for (const code of earned) {
    const id = "badge-" + code;
    if (!ids.has(id)) next.push({ id, kind: "badge", day: "", code });
  }
  return next;
}
if (typeof module !== "undefined")
  module.exports = { evaluateMood, preserveBadges };
