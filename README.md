# Mammon
Tame your inner demon of greed. Track your spending, control your budget, and conquer your wishlist before it conquers your wallet.

## Run
Serve this directory with `python -m http.server 8080` or deploy as a static site. For standalone Google login, allow the deployed root URL (including trailing slash) in Supabase Auth redirect URLs. [Open Mammon](https://mammon-m.vercel.app/)

## Storage
The same expense_transactions table stores transactions and wishlist goals. Run setup.sql only on a fresh project. Goals use kind "wish" with an empty day so older versions exclude them from monthly totals. Saved amounts track progress only. Buying a goal replaces it with one expense in the same save. Local data stays on the original browser and domain. Import it from that origin after signing in before switching domains.

For local migration download JSON from https://qtuan.vercel.app/recover.html on the original browser, then import it in Mammon. Existing IDs are skipped.
