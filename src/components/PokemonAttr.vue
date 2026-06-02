<script setup>
const props = defineProps({
  title: {
    type: String,
    required: true,
  },
  icon: {
    type: String,
    required: true,
  },
  value: {
    type: [String, Number],
    required: true,
  },
});
</script>
<template>
  <v-sheet class="border d-flex items-center pa-1 gap-2 h-100">
    <v-icon>{{ icon }}</v-icon>
    <div>
      <p class="text-label">{{ title }}</p>
      <p class="text-[.8rem]">{{ value }}</p>
    </div>
  </v-sheet>
</template>
