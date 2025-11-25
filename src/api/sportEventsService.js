import httpClient from "@/api/httpClient";
import { fetchToken } from "@/api/tokenService";
import cpservmConfig from "@/config/cpservmConfig";

 /**
 * JS-аналог PHP-функції getResult()
 * параметри — в одному об’єкті, без "зоопарку" аргументів
 */
export async function getSportEvents({
  sportId,
  timeEvent,        // "prematch" / "live" etc
  countEvent = 0,
  dateFrom,
  dateTo,
  tournamentIds,
  gameId,
  lang = cpservmConfig.defaultLang,
} = {}) {
  if (!sportId) {
    throw new Error("sportId is required");
  }
  if (!timeEvent) {
    throw new Error("timeEvent is required");
  }

  const token = await fetchToken();

  const url = `/marketing/datafeed/${timeEvent}/api/v2/sportevents`;

  const params = new URLSearchParams();

  // дати
  if (dateFrom) params.append("dateFrom", dateFrom);
  if (dateTo) params.append("dateTo", dateTo);

  // партнерський ref
  params.append("ref", cpservmConfig.partnerRef);

  // мова
  if (lang) params.append("lng", lang);

  // спорт / турніри / конкретний матч
  params.append("sportids", sportId);
  if (tournamentIds) params.append("tournamentids", tournamentIds);
  if (gameId) params.append("sporteventids", gameId);

  // інші параметри як у PHP
  params.append("count", countEvent || 5); // кількість подій яку повернути
  params.append("schemeofgettingoddsoperations", "GetAllOdds");
  params.append("types", 1);

  const res = await httpClient.get(`${url}?${params.toString()}`, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  return res.data;
}