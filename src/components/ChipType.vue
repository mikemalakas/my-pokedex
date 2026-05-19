<script setup>
const props = defineProps({
  type: {
    type: String,
    required: true,
  },
});
</script>

<template>
  <v-chip
    class="poke-type text-subtitle-2"
    :class="`type-${type}`"
    density="compact"
    label
  >
    {{ type }}
  </v-chip>
</template>
