---
name: ecommerce-flow-testing
description: Domain test ideas for shopping apps - catalogue, filters/sort, favourites/likes, cart, checkout, orders, accounts. Use when the target is an e-commerce site such as bstackdemo.com.
---

# E-commerce test ideas

- **Catalogue:** product count, price/name format, images load, vendor/brand filters (single, multiple, clear), sort (low-high, high-low, A-Z) verified against displayed prices, empty-result state.
- **Favourites / likes:** like and unlike toggles icon state; count updates; favourites view shows exactly the liked items; persistence across reload, sign-out/in, filter change, second browser; anonymous user behaviour (redirect to sign-in?); rapid double-clicks; unliking the last item; per-user isolation.
- **Cart:** add one/two/many; increase/decrease quantity; remove; subtotal and total maths (check cents/rounding); cart badge count; cart survives reload; add same item twice; closing/reopening the cart drawer.
- **Checkout:** required fields, invalid formats (postcode, email), whitespace-only names; back from checkout keeps cart; order summary matches cart; confirmation page content and order number; double-submit protection; empty-cart checkout blocked.
- **Orders:** order appears in history; contents and totals match; another user's orders not visible.
- **Accounts:** valid/invalid login with distinct messages, locked/blank fields, logout clears session, protected URLs when logged out.
- **Business-rule abuse:** negative or zero quantity, price edited client-side, coupon reuse, checkout without login.
- **bstackdemo specifics:** demo user `demouser` / `testingisfun99` (users like `fav_user`, `locked_user`, `image_not_loading_user`, `existing_orders_user` exist as special cases); vendor filters Apple/Samsung/Google/OnePlus.
