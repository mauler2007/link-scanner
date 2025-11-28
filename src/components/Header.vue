<script setup>
import { useAuth } from "@/composables/useAuth";

const { user, logout } = useAuth(); // дістаю тільки потрібні змінні
</script>

<template>
    <header class="border-b border-slate-200 py-4">
        <div class="container mx-auto flex items-center justify-between">
            <div class="flex justify-between min-w-full">
                <div class="flex items-center gap-4">
                    <img src="/Logo_small.png" alt="Logo" class="w-11" />
                </div>

                <!-- Якщо юзер залогінений -->
                <div v-if="user" class="flex items-center gap-3 text-sm ml-auto">
                    <span class="text-gray-300">{{ user.username }}</span>

                    <button @click="logout" class="flex items-center gap-1 px-3 py-1 border rounded-md text-xs hover:bg-gray-700">
                        logout
                        <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <rect fill="white" fill-opacity="0.01" />
                            <path d="M23.9917 6L6 6L6 42H24" stroke="#ffffff" stroke-width="4" stroke-linecap="round"
                                stroke-linejoin="round" />
                            <path d="M33 33L42 24L33 15" stroke="#ffffff" stroke-width="4" stroke-linecap="round"
                                stroke-linejoin="round" />
                            <path d="M16 23.9917H42" stroke="#ffffff" stroke-width="4" stroke-linecap="round"
                                stroke-linejoin="round" />
                        </svg> 
                    </button>
                </div>

                <!-- Якщо юзер НЕ залогінений -->
                <div v-else class="text-gray-400 text-sm">
                    Not logged in
                </div>
            </div>
        </div>
    </header>
</template>

<style scoped>
svg {
    height: 16px;
    width: auto;
}

rect {
    width: 16px;
    height: 16px;
}
</style>
