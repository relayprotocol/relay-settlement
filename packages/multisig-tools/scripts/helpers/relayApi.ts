export const RELAY_REQUESTS_URL = "https://api.relay.link/requests/v3"

/// Headers for GET /requests/v3, which requires an API key.
export const relayApiHeaders = () => {
  const apiKey = process.env.RELAY_API_KEY
  if (!apiKey) {
    throw new Error("RELAY_API_KEY is required to read GET /requests/v3")
  }
  return { "x-api-key": apiKey }
}
