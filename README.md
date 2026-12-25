# Mammon
Tame your inner demon of greed. Track your spending, control your budget, and conquer your wishlist before it conquers your wallet.

## Run
Serve this directory with `python -m http.server 8080` or deploy as a static site. For standalone Google login, allow the deployed root URL (including trailing slash) in Supabase Auth redirect URLs. The portfolio deployment at /expenses/ uses the existing /win callback.

## Storage
The same expense_transactions table stores transactions and wishlist goals. Run setup.sql only on a fresh project. Goals use kind "wish" with an empty day so older versions exclude them from monthly totals. Saved amounts track progress only. Buying a goal replaces it with one expense in the same save. Local data stays on the original browser and domain. Import it from that origin after signing in before switching domains.

## Releases
The My_CV build pins a reviewed Mammon commit and SHA-256 of index.html. Update both values in the CV build script to release a new version there.
