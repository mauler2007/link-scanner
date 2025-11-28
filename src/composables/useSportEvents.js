import { ref } from "vue";
import { parseEventUrl } from "@/utils/parseEventUrl";
import { getSportEvents } from "@/api/sportEventsService";

export function useSportEvents() {
  const inputLink = ref(""); // те, що у полі вводу прямо зараз
  const lastSubmittedLink = ref(""); // те, що юзер реально УЖЕ "засабмітив"
  const loading = ref(false);
  const error = ref("");
  const events = ref(null);
  const parsedInfo = ref(null); // тільки для вивода результата парсинга  введеного радка

  async function loadByLink(rawLink) {
    inputLink.value = rawLink;
    loading.value = true;
    error.value = "";
    events.value = null;
    parsedInfo.value = null; // очищаємо
    lastSubmittedLink.value = rawLink; // запам’ятали, що юзер ввів

    try {
      const parsed = parseEventUrl(rawLink); // утиліта яка парсить лінку  від користувача

      parsedInfo.value = parsed; // ← ЗБЕРІГАЄМО парсер, при потребі можна  вивести на фронт.

      const data = await getSportEvents({
        sportId: parsed.sportId || 1,
        timeEvent: "prematch",
        gameId: parsed.eventId,
        countEvent: 5,
      });

      events.value = data;
    } catch (e) {
      error.value = e.message || "API error";
    } finally {
      loading.value = false;
    }
  }

  return { inputLink, loading, error, events, parsedInfo, lastSubmittedLink, loadByLink };
}
