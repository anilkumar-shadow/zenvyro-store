# ZENVYRO — Storefront

ZENVYRO is a static storefront for digital products and creative services.

## Current storefront
- Product: ZENVYRO Small Business Starter Kit — ₹299.
- Product details include invoice, quotation, stock, daily sales/payment and expense tracking templates, plus a PDF guide.
- Responsive landing page, product filters, cart drawer and quantity controls.
- Single Starter Kit checkout opens the configured Razorpay Payment Link.
- Multi-item cart requests are sent to WhatsApp: +91 6367313589.
- Contact enquiries open WhatsApp.

## Publish
This repository is configured for a static website. If GitHub Pages is enabled, changes to the `main` branch will be published according to the Pages build/deployment settings. Check **Settings → Pages** for the current source and deployment status.

## Payment and delivery limitations
- The Razorpay URL is a payment-link redirect for one Starter Kit priced at ₹299; it is not a dynamic checkout.
- Payment status is not verified by this static site.
- Digital files are not delivered automatically.
- Verify each payment in the Razorpay Dashboard before manually sending the purchased files.
- Never place Razorpay API secrets or private credentials in frontend files.

## Before public launch
- Confirm the Razorpay link is active and the amount/product match.
- Replace or add product assets and descriptions only after final product files are ready.
- Test checkout on a phone and desktop.
- Add a real support email and publish appropriate privacy, terms, refund and delivery policies.
- Confirm domain and trademark availability separately.


## Zero-budget launch operations
- `ZENVYRO_LAUNCH_PLAYBOOK.md` — positioning, first offers, free tool stack, seven-day launch sprint, customer outreach and launch blockers.
- `lead-tracker.csv` — blank prospect tracker template for researched, relevant business enquiries.
