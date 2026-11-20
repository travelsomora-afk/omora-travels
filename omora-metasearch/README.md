# Omora Travels — India Flight Metasearch Starter

Responsive flight-comparison website starter for Omora Travels.

## Included
- Responsive flight search form (airport codes, date, passenger count, one-way/return selector)
- Results UI sorted by price
- Backend `POST /api/search` endpoint with validation
- Provider adapter boundary in `src/provider.js`
- Safe demo mode with fictional sample rows, visibly marked and not bookable
- No scraping, no fake live fares, no client-side API secrets

## Run locally
Requires Node.js 20+.

```bash
npm start
```
Open http://localhost:3000. The server runs in demo mode by default. The sample prices and providers are fictional and cannot be booked.

## Live search is not enabled yet
Omora must first be accepted by an affiliate/search provider and receive permission, current API documentation, credentials and tracking/link rules. Implement `searchApprovedProvider()` in `src/provider.js` using that provider's current documentation, then normalize offers to the fields shown in the function comment.

Do not scrape airline/OTA websites, expose API keys in browser JavaScript, invent booking links, or combine metasearch feeds where the provider's terms prohibit it. Some affiliate APIs require user-initiated searches, server-side requests and booking links generated only after a user's click. Follow the exact agreement for the provider you join.

## Production checklist
1. Buy a domain and configure DNS.
2. Deploy on a Node-compatible host with HTTPS.
3. Set `DEMO_MODE=false` only after live provider integration has been implemented and tested.
4. Store provider credentials as server-side environment secrets.
5. Implement provider-compliant affiliate click tracking and a strict redirect allow-list.
6. Add privacy policy, terms, affiliate disclosure, contact details and customer support process.
7. Verify final price, baggage, convenience fees, taxes, cancellation rules and mobile experience.

## Current status
- Frontend: working prototype.
- Backend: working validation + demo search endpoint.
- Live flight inventory: not connected.
- Affiliate links / commission tracking: not active.
- Ticketing/payment: intentionally excluded; this is a metasearch/redirect model.
