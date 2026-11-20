/**
 * Provider adapter boundary. Implement only after Omora is approved by an
 * affiliate/search provider and receives current API docs, credentials and
 * tracking rules. Keep secrets server-side.
 *
 * Normalize provider results to:
 * { offerId, provider, airline, flightNumber, depart, arrive, duration,
 *   stops, price, currency, baggage, bookingUrl, isDemo:false }
 *
 * Follow the chosen provider's terms exactly. Do not scrape OTA websites or
 * combine metasearch feeds where the provider prohibits it.
 */
async function searchApprovedProvider(search) {
  if (!process.env.FLIGHT_PROVIDER || process.env.FLIGHT_PROVIDER === 'none') {
    throw new Error('No approved flight provider configured.');
  }
  throw new Error(`Adapter for ${process.env.FLIGHT_PROVIDER} is not implemented; map its current approved API docs here.`);
}
module.exports = { searchApprovedProvider };
