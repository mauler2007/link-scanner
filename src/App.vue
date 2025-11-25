<script setup>
import Header from "@/components/Header.vue";
import OutputDesk from "@/components/OutputDesk.vue";
import EventInput from "@/components/EventInput.vue";
import EventSummary from "@/components/EventSummary.vue";

import { useSportEvents } from "@/composables/useSportEvents";
// import { getSportEvents } from "@/api/sportEventsService";

// import apiEventsArray from "@/events/events.json"; // замінить даними із бекенда // або тестово

// забираємо реактивний стейт і метод із composable
const {
    link,
    loading,
    error,
    events,
    parsedInfo,   // якщо ти це повертаєш у useSportEvents
    loadByLink,
} = useSportEvents();

// просто прокидаємо у EventInput
function handleUserLinkSubmit(userLink) {
    loadByLink(userLink); // всередині: парсинг URL + getSportEvents()
}


// async function handleUserLinkSubmit(link) {
//   string.value = link;
//   loading.value = true;
//   error.value = "";

//   try {
//     // TODO: тут розпарсити link у sportId / gameId / timeEvent
//     const data = await getSportEvents({
//       sportId: 110163,
//       timeEvent: "prematch",
//       countEvent: 10,
//     });

//     events.value = data;
//   } catch (e) {
//     console.error(e);
//     error.value = e.message || "API error";
//   } finally {
//     loading.value = false;
//   }
// }

</script>

<template>
    <Header></Header>
    <main bg-slate-900 min-h-screen text-slate-100>
        <div class="container mx-auto px-4 py-8">
            <section class="bg-slate-800/80 border border-slate-700 rounded-2xl p-6 shadow-lg">
                <div class="flex items-center justify-between mb-4">
                    <h1 class="text-2xl font-semibold">Link Scanner</h1>
                    <!-- статус системи -->
                    <span class="text-xs px-3 py-1 rounded-full" :class="loading
                        ? 'bg-amber-500/20 text-amber-300'
                        : error
                            ? 'bg-red-500/20 text-red-300'
                            : 'bg-emerald-500/20 text-emerald-300'">
                        <template v-if="loading">Loading…</template>
                        <template v-else-if="error">Error</template>
                        <template v-else>Ready</template>
                    </span>
                </div>

                <p class="text-sm text-slate-400 mb-4">
                    Enter your link
                    <span class="font-mono text-xs text-slate-300">
                        https://betandyou.com/en/line/football/.../286988056-chelsea-arsenal
                    </span>
                    and press Enter. The system will check whether the event exists in the API.
                </p>

                <!-- зв'язок інпута з link через v-model, Enter -> handleUserLinkSubmit -->
                <EventInput v-model="link" @submit="handleUserLinkSubmit" />

                <p class="mt-3 text-xs text-slate-400">
                    Current link:
                    <span class="font-mono text-slate-200 break-all">{{ link }}</span>
                </p>

                <!-- Вивід помилки -->
                <p v-if="error" class="mt-3 text-sm text-red-400">
                    {{ error }}
                </p>

                <!-- Коротке резюме події -->
                <div v-if="events && events.items?.length" class="mt-6">
                    <EventSummary :event="events.items[0]" />
                </div>

                <!-- Якщо вже є реальні дані з API — показуємо їх -->
                <div v-if="events" class="mt-6">
                    <OutputDesk :items="events" />
                </div>


                <!-- Опціонально: подивитися, що саме розпарсив парсер -->
                <!-- <pre v-if="parsedInfo" class="text-xs bg-gray-900 text-white p-2 mt-2">
                    {{ JSON.stringify(parsedInfo, null, 2) }}
                </pre> -->

                <!-- Тестуово — мок (імпортувати із eventa/event.json )-->
                <!-- <OutputDesk v-else :items="apiEventsArray" /> -->
            </section>
        </div>
    </main>
    <footer>
        <div class="container">
            footer<br>
        </div>
    </footer>
</template>

<style scoped>
.product {
    padding: 20px;
    border: 1px solid #ffbb04;
    margin-bottom: 10px;
}
</style>