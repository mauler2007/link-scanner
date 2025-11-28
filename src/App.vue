<script setup>
import { onMounted, ref } from "vue";

import { useAuth } from "@/composables/useAuth";

import Header from "@/components/Header.vue";
import OutputDesk from "@/components/OutputDesk.vue";
import EventInput from "@/components/EventInput.vue";
import LoginForm from "@/components/LoginForm.vue";

import { useSportEvents } from "@/composables/useSportEvents";

// забираємо реактивний стейт і метод із composable
const {
    inputLink, // те, що у полі вводу прямо зараз
    lastSubmittedLink, // те, що юзер реально УЖЕ "засабмітив"     
    loading,
    error,
    events,
    parsedInfo,   //  повернув щоб дебажити роботу парсера у useSportEvents, а також з цим можна буде працювати для заведення матчів в майбутньому
    loadByLink,
} = useSportEvents();

// прокидаємо у EventInput
function handleUserLinkSubmit(userLink) {

    loadByLink(userLink); // всередині: парсинг URL + getSportEvents()
    inputLink.value = ""; // чистимо поле після успішного сабміта
}
// https://betandyou.com/en/line/football/127733-spain-la-liga/287127194-athletic-bilbao-real-madrid
// забираємо реактивний стейт і методи із composable
const {
    user,
    authLoading,
    authError,
    checkAuth,
    login,
    logout,
} = useAuth();

onMounted(() => {
    checkAuth();
});

const fullYear = new Date().getFullYear();

</script>

<template>
    <Header></Header>
    <main class="bg-slate-900 min-h-screen text-slate-100">
        <div class="container mx-auto px-4 py-8">

            <!-- 1. Стан завантаження auth -->
            <div v-if="authLoading" class="py-10 text-center">
                Checking access...
            </div>

            <!-- 2. Якщо не залогінений — показуємо login форму -->
            <div v-else-if="!user" class="max-w-sm mx-auto p-6  rounded-lg">
                <LoginForm :error="authError" @submit="login" />
            </div>

            <!-- 3. Якщо залогінений — показуємо адмінку -->
            <section v-else class="bg-slate-800/80 border border-slate-700 rounded-2xl p-6 shadow-lg">
                <div class="flex items-center justify-between mb-4">
                    <div class="flex items-center justify-between mb-4">
                        <h1 class="text-2xl font-semibold">Link Scanner</h1>
                    </div>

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
                    <span class="font-mono text-xs text-slate-300 break-words whitespace-normal">
                        https://betandyou.com/en/line/football/.../286988056-chelsea-arsenal
                    </span>
                    and press Enter. The system will check whether the event exists in the API.
                </p>

                <!-- зв'язок інпута з link через v-model, Enter -> handleUserLinkSubmit -->
                <EventInput v-model="inputLink" @submit="handleUserLinkSubmit" />

                <p class="mt-3 text-xs text-slate-400">
                    Current link:
                    <span class="font-mono text-slate-200 break-all">
                        {{ lastSubmittedLink }}
                    </span>
                </p>

                <!-- Вивід помилки -->
                <p v-if="error" class="mt-3 text-sm text-red-400">
                    {{ error }}
                </p>

                <!-- Якщо вже є реальні дані з API — показуємо їх -->
                <div v-if="events" class="mt-6">
                    <OutputDesk :items="events" />
                </div>
                <!-- https://betandyou.com/en/line/football/127733-spain-la-liga/287127187-barcelona-atletico-madrid -->

                <!-- Опціонально: подивитися, що саме розпарсив парсер -->
                <!-- <pre v-if="parsedInfo" class="text-xs bg-gray-900 text-white p-2 mt-2">
                    {{ JSON.stringify(parsedInfo, null, 2) }}
                </pre> -->

            </section>
        </div>
    </main>
    <footer>
        <div class="container">
            <p>
                Copyright © 2010 — {{ fullYear }} «BETANDYOU»
            </p>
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