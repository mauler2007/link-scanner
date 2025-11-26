// import httpClient from "@/api/httpClient";
// import tokenCred from "@/token/token.js"; // client_id / client_secret

import axios from "axios";
const TOKEN_URL = import.meta.env.VITE_TOKEN_URL; // 

// "https://bettest.site/__TOKEN__/token.json";
//   "https://domain.betdomain.com/odds-api/token-odds/odds-token.json";

let cachedToken = null;
let cachedExpiresAt = 0; // timestamp в мс


export async function fetchToken() {
  //  кеш по часу життя 3600
  // оновлення токена за хвилину  до того як спливе expires_in  60_000
  const now = Date.now();
  if (cachedToken && now < cachedExpiresAt - 60000) {
    return cachedToken;
  }

//   const params = new URLSearchParams();
//   params.append("client_id", tokenCred.client_id);
//   params.append("client_secret", tokenCred.client_secret);

  // забираємо json з мого бекенда
  const { data } = await axios.get(TOKEN_URL, {
    // якщо токен-файл на тому ж домені – нічого більше не треба
    // якщо на іншому субдомені – переконайся, що CORS дозволяє
    withCredentials: false,
  });

//   const res = await httpClient.post("/token", params, {
//     headers: {
//       "Content-Type": "application/x-www-form-urlencoded",
//     },
//   });

  // адаптуй під реальну структуру odds-token.json
  const accessToken = data.access_token;
  const expires_in = data.expires_in ?? 3600; // сек


  // залежить від того, що реально повертає API
//   const data = res?.data;
//   const accessToken = data?.access_token;

 if (!accessToken) {
    throw new Error("No access_token in token response");
  }

  cachedToken = accessToken;

  if (expires_in) {
    cachedExpiresAt = now + expires_in * 1000;
  } else {
    cachedExpiresAt = now + 10 * 60 * 1000; // дефолт 10 хв, якщо нічого не прийшло
  }

  return cachedToken;
}