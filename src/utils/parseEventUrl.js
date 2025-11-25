
// мапа "спортивний ключ" → sportId (підлаштувати під API)
const SPORT_IDS = {
  football: 1,
  iceHockey: 2,
  basketball: 3,
  tennis: 4,
  baseball: 5,
  volleyball: 6,
  rugby: 7,
  handball: 8,
  boxing: 9,
  tableTennis: 10,
  chess: 11,
  billiards: 12,
  americanFootball: 13,
  futsal: 14,
  bandy: 15,
  badminton: 16,
  waterPolo: 17,
  biathlon: 19,
  darts: 21,
  beachSoccer: 25,
  formula1: 26,
  australianRules: 28,
  beachVolleyball: 29,
  snooker: 30,
  esports: 40,
  horseRacing: 44,
  martialArts: 56,
  cricket: 66,
  greyhoundRacing: 68,
  kabaddi: 180,
  ufc: 189,
};

export function parseEventUrl(rawUrl) {
  let url;
  try {
    url = new URL(rawUrl);
  } catch {
    throw new Error("Invalid URL");
  }

  const segments = url.pathname.split("/").filter(Boolean);
  // /en/line/football/88637-england-premier-league/286988056-chelsea-arsenal
  // 0   1    2         3                                  4

  if (segments.length < 5) {
    throw new Error("Unexpected URL format");
  }

  const sportKey = segments[2];          // 'football'
  const tournamentSegment = segments[3]; // '88637-england-premier-league'
  const eventSegment = segments[4];      // '286988056-chelsea-arsenal'

  // tournamentId
  const [tournamentIdPart, ...tournamentSlugParts] = tournamentSegment.split("-");
  const tournamentId = Number(tournamentIdPart);
  const tournamentSlug = tournamentSlugParts.join("-");

  if (!Number.isFinite(tournamentId)) {
    throw new Error("Invalid tournament id in URL");
  }

  // eventId
  const [eventIdPart, ...eventSlugParts] = eventSegment.split("-");
  const eventId = Number(eventIdPart);
  const eventSlug = eventSlugParts.join("-");

  if (!Number.isFinite(eventId)) {
    throw new Error("Invalid event id in URL");
  }

  const sportId = SPORT_IDS[sportKey] ?? null;

  return {
    sportKey,        // 'football'
    sportId,         // 1 (якщо є в SPORT_IDS)
    tournamentId,    // 88637
    tournamentSlug,  // 'england-premier-league'
    eventId,         // 286988056
    eventSlug,       // 'chelsea-arsenal'
    rawPath: url.pathname,
  };
}
