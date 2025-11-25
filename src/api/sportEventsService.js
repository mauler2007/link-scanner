import httpClient from "@/api/httpClient";
import { fetchToken } from "@/api/tokenService";
import cpservmConfig from "@/config/cpservmConfig";

/**
* аналог PHP-функції getResult()
* параметри — в одному об’єкті.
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

    // партнерський ref . Идентификатор партнера (параметр необходимо уточнять у менеджера)
    params.append("ref", cpservmConfig.partnerRef);

    // Двухбуквенный код языка. Значение по умолчанию "en"
    if (lang) params.append("lng", lang);

    //Идентификаторы спортов через запятую. По умолчанию — все спорты из справочника
    params.append("sportids", sportId);

    //Идентификаторы турниров через запятую. По умолчанию — все турниры.
    if (tournamentIds) params.append("tournamentids", tournamentIds);

    //  Идентификаторы спортивных событий через запятую.может принимать как sportEventId. так и constSportEventId (общий идентификатор Важно:события для линии и лайва). Чтобы найти матч из линии в лайве после его начала, используйте constSportEventId.
    if (gameId) params.append("sporteventids", gameId);

    // Макс. кол-во спорт. событий, которое будет возвр. в ответе. По умолчанию 100.
    params.append("count", countEvent || 5);

    // Схема возвращаемых маркетов.
    params.append("schemeofgettingoddsoperations", "GetAllOdds");
    
    // Идентификаторы типов спортивных событий через запятую. По умолчанию всегда 1 (основной тип).
    params.append("types", 1);

    const res = await httpClient.get(`${url}?${params.toString()}`, {
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
        },
    });

    return res.data;
}