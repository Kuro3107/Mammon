const assert = require("node:assert/strict");
const { evaluateMood, preserveBadges } = require("./mood.js");
const date = "2026-02-01";
const plan = { kind: "plan", limit: 100, target: 200 };
const tx = (amount, kind = "Chi", day = date) => ({ day, kind, amount });
const mood = (entries, balance = 0) =>
  evaluateMood([plan, ...entries], date, balance);
for (const [amount, state] of [
  [79, "cool"],
  [80, "neutral"],
  [100, "neutral"],
  [101, "devil"],
])
  assert.equal(mood([tx(amount)]).state, state);
assert.equal(mood([tx(200, "Thu")]).state, "angel");
assert.equal(mood([tx(201, "Thu")], -1).state, "skull");
assert.equal(mood([tx(101, "Chi", "2026-02-02")]).state, "cool");
const streak = ["2025-11", "2025-12", "2026-01"].map((m) =>
  tx(400000, "Thu", m + "-01"),
);
assert(mood(streak).earned.has("diamond"));
assert(!mood(streak.slice(1)).earned.has("diamond"));
assert(mood(streak).earned.has("million"));
assert(!mood([tx(1, "Chi", "2026-01-31")]).canConfirm);
assert(mood(preserveBadges([], streak, date)).earned.has("coin"));
assert(mood([{ kind: "wish", saved: 100, cost: 100 }]).earned.has("wish"));
