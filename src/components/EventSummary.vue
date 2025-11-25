<script setup>
const props = defineProps({
  event: {
    type: Object,
    required: true,
  },
});

function formatDate(ts) {
  if (!ts) return "";
  return new Date(ts * 1000).toLocaleString();
}
</script>

<template>
  <div class="bg-slate-900/80 border border-slate-700 rounded-xl p-4">
    <div class="flex flex-wrap justify-between gap-2 items-center mb-2">
      <h2 class="text-lg font-semibold">
        {{ event.opponent1NameLocalization }} — {{ event.opponent2NameLocalization }}
      </h2>

      <span class="text-xs px-2 py-1 rounded-full bg-sky-500/20 text-sky-300">
        {{ event.tournamentNameLocalization }}
      </span>
    </div>

    <p class="text-xs text-slate-400">
      {{ formatDate(event.startDate) }}
      <span v-if="event.matchInfoObject?.locationCountry">
        · {{ event.matchInfoObject.locationCountry }},
        {{ event.matchInfoObject.location }}
      </span>
    </p>

    <div class="flex flex-wrap gap-3 text-[11px] text-slate-400 mt-3">
      <span>sportId: {{ event.sportId }}</span>
      <span>tournamentId: {{ event.tournamentId }}</span>
      <span>sportEventId: {{ event.sportEventId }}</span>
      <span v-if="event.hasVideo">🎥 video</span>
      <span v-if="event.waitingLive">⏱ waiting live</span>
    </div>
  </div>
</template>
