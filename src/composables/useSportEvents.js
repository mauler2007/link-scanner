import { ref } from "vue";
import { parseEventUrl } from "@/utils/parseEventUrl";
import { getSportEvents } from "@/api/sportEventsService";

export function useSportEvents() {
  const link = ref("");
  const loading = ref(false);
  const error = ref("");
  const events = ref(null);
  const parsedInfo = ref(null); // тільки для вивода результата парсинга  введеного радка

  async function loadByLink(rawLink) {
    link.value = rawLink;
    loading.value = true;
    error.value = "";
    events.value = null;
    parsedInfo.value = null; // очищаємо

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

  return { link, loading, error, events, parsedInfo, loadByLink };
}
