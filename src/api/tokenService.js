import httpClient from "@/api/httpClient";
import tokenCred from "@/token/token.js"; // client_id / client_secret

let cachedToken = null;
let cachedExpiresAt = null; // timestamp

export async function fetchToken() {
  //  кеш по часу життя 3600
  // оновлдення токена за хвилину  до того як спливе expires_in  60_000
  const now = Date.now();
  if (cachedToken && cachedExpiresAt && now < cachedExpiresAt - 60000) {
    return cachedToken;
  }

  const params = new URLSearchParams();
  params.append("client_id", tokenCred.client_id);
  params.append("client_secret", tokenCred.client_secret);

  const res = await httpClient.post("/token", params, {
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
  });

  // залежить від того, що реально повертає API
  const data = res?.data;
  const accessToken = data?.access_token;

  cachedToken = accessToken;

  if (data.expires_in) {
    cachedExpiresAt = now + data.expires_in * 1000;
  } else {
    cachedExpiresAt = now + 10 * 60 * 1000; // дефолт 10 хв, якщо нічого не прийшло
  }

  return cachedToken;
}