<script setup>
import { computed } from "vue";

const props = defineProps({
    // сюди прилітає весь обʼєкт з API: { count, items: [...] }
    items: {
        type: Object,
        required: true,
    },
});

const events = computed(() => props.items?.items ?? []);

function formatDate(timestamp) {
    if (!timestamp) return "";
    // API віддає секунди → множимо на 1000
    return new Date(timestamp * 1000).toLocaleString();
}
</script>

<template>
    <section>
        <h2 class="text-xl font-semibold mb-4">Events ({{ items.count }})</h2>
        <div v-if="events.length" class="space-y-6">
            <!-- один блок на подію -->
            <article v-for="event in events" :key="event.constSportEventId || event.sportEventId"
                class="border border-gray-700 rounded-xl p-4 bg-gray-900/60">
                <!-- шапка події -->
                <header class="mb-3">
                    <div class="flex flex-wrap justify-between gap-2 items-center mb-2">

                        <h3 class="text-lg font-semibold">
                            {{ event.opponent1NameLocalization }} — {{ event.opponent2NameLocalization }}
                        </h3>

                        <p class="text-xs px-2 py-1 rounded-full bg-sky-500/20 text-sky-300">
                            {{ event.tournamentNameLocalization }}
                        </p>
                    </div>
                    <p class="text-xs text-slate-400 mt-1">
                        {{ formatDate(event.startDate) }}
                        <span v-if="event.matchInfoObject?.locationCountry">
                            · {{ event.matchInfoObject.locationCountry }},
                            {{ event.matchInfoObject.location }}
                        </span>
                    </p>

                    <a v-if="event.link" :href="event.link" target="_blank" rel="noopener noreferrer"
                        class="inline-block mt-2 text-xs text-sky-400 hover:text-sky-300 underline break-all whitespace-normal">
                        {{ event.link }}
                    </a>
                </header>

                <!-- короткі тех. дані -->
                <div class="flex flex-wrap gap-3 text-xs text-gray-400 mb-3">
                    <span>sportId: {{ event.sportId }}</span>
                    <span>tournamentId: {{ event.tournamentId }}</span>
                    <span>sportEventId: {{ event.sportEventId }}</span>
                    <span v-if="event.hasVideo">🎥 video</span>
                    <span v-if="event.waitingLive">⏱ waiting live</span>
                </div>
                    <h4 class="text-sm font-medium mb-2">
                        Markets ({{ event.oddsLocalization?.length || 0 }})
                    </h4>
            </article>
        </div>

        <p v-else class="text-gray-400 text-sm">
            No events loaded.
        </p>
    </section>
</template>
