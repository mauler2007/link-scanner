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

    <div
      v-if="events.length"
      class="space-y-6"
    >
      <!-- один блок на подію -->
      <article
        v-for="event in events"
        :key="event.constSportEventId || event.sportEventId"
        class="border border-gray-700 rounded-xl p-4 bg-gray-900/60"
      >
        <!-- шапка події -->
        <header class="mb-3">
          <h3 class="text-lg font-semibold">
            {{ event.opponent1NameLocalization }} — {{ event.opponent2NameLocalization }}
          </h3>

          <p class="text-sm text-gray-400">
            {{ event.tournamentNameLocalization }}
          </p>

          <p class="text-xs text-gray-500 mt-1">
            {{ formatDate(event.startDate) }}
            <span v-if="event.matchInfoObject?.locationCountry">
              · {{ event.matchInfoObject.locationCountry }},
              {{ event.matchInfoObject.location }}
            </span>
          </p>

          <a
            v-if="event.link"
            :href="event.link"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-block mt-2 text-xs text-sky-400 hover:text-sky-300 underline"
          >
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

        <!-- акордеон по маркетах -->
        <section>
          <h4 class="text-sm font-medium mb-2">
            Markets ({{ event.oddsLocalization?.length || 0 }})
          </h4>

          <ul
            v-if="event.oddsLocalization?.length"
            class="max-h-80 overflow-y-auto border border-gray-800 rounded-lg divide-y divide-gray-800"
          >
            <li
              v-for="market in event.oddsLocalization"
              :key="`${market.type}-${market.parameter}`"
              class="bg-black/40"
            >
              <!-- details/summary = простий акордеон без зайвої логіки -->
              <details class="group">
                <summary
                  class="cursor-pointer flex items-center justify-between px-3 py-2 text-sm hover:bg-gray-800/80"
                >
                  <span class="mr-3">
                    {{ market.display }}
                  </span>

                  <span class="flex items-center gap-3 text-xs text-gray-400">
                    <span class="font-mono">
                      {{ market.oddsMarket }}
                    </span>
                    <span
                      class="px-2 py-0.5 rounded-full text-[10px]"
                      :class="market.isBlocked
                        ? 'bg-red-900/40 text-red-300'
                        : 'bg-emerald-900/40 text-emerald-300'"
                    >
                      {{ market.isBlocked ? 'blocked' : 'active' }}
                    </span>
                  </span>
                </summary>

                <div class="px-3 pb-3 pt-1 text-xs text-gray-400 space-y-1">
                  <p>Type: {{ market.type }}</p>
                  <p v-if="market.parameter !== 0">Parameter: {{ market.parameter }}</p>
                  <p v-if="market.playerName">
                    Player: {{ market.playerName }} (id: {{ market.playerId }})
                  </p>
                  <p v-if="market.isCenter">
                    Center: <span class="text-amber-300">recommended</span>
                  </p>
                </div>
              </details>
            </li>
          </ul>

          <p v-else class="text-xs text-gray-500">
            No markets for this event.
          </p>
        </section>
      </article>
    </div>

    <p
      v-else
      class="text-gray-400 text-sm"
    >
      No events loaded.
    </p>
  </section>
</template>
