<script setup>
import { useRouter } from "vue-router";

const router = useRouter();

const props = defineProps({
  pokemon: {
    type: Object,
    required: true,
  },
});

const goToPokemonDetails = () => {
  router.push({
    path: `/pokemon/${props.pokemon.name}`,
    query: { id: props.pokemon.id },
  });
};
</script>
<template>
  <v-card
    @click="goToPokemonDetails"
    class="pokemon-card border"
    elevation="2"
    width="100%"
  >
    <v-card-text>
      <p class="text-center">#{{ String(pokemon.id).padStart(3, "0") }}</p>
      <div class="">
        <v-img :src="pokemon.image" class="mx-auto" width="80" />
      </div>
      <h3 class="text-center">{{ pokemon.name }}</h3>
      <div class="d-flex justify-center">
        <v-chip
          v-for="type in pokemon.types"
          :key="type"
          class="ma-2 text-subtitle-2 poke-type"
          :class="`type-${type}`"
          density="compact"
        >
          {{ type }}
        </v-chip>
      </div>
    </v-card-text>
  </v-card>
</template>
