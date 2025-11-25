<script setup>

import { computed } from "vue";

const props = defineProps({
    //  автоматично генерує і очікує  саме назву modelValue для v-model.
  modelValue: {
    type: String,
    default: "",
  },
});
const emit = defineEmits(["update:modelValue" , "submit"]);

const value = computed({
  get() {
    return props.modelValue;
  },
  set(newVal) {
    emit("update:modelValue", newVal);
  },
});

function onInput(event) {
  value.value = event.target.value; // автоматично пушить у батька
}

function onEnter() {
  if (!value.value) return;
  emit("submit", value.value); // тригеримо API-логіку
}

</script>

<template>
  <div class="mb-4">
    <input
      type="text"
      class="mb-2 border rounded-md py-2 pl-5 pr-4 outline-none focus:border-gray-400 text-black w-full"
      placeholder="Search Event"
      :value="value"
      @input="onInput"
      @keyup.enter="onEnter"
    />
  </div>
</template>
