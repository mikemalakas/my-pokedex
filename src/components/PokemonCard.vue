<script setup>
import { useRouter } from "vue-router";
import ChipType from "@/components/ChipType.vue";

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
        <v-img :src="pokemon.image" class="mx-auto" width="100" />
      </div>
      <h3 class="text-center">{{ pokemon.name }}</h3>
      <div class="d-flex justify-center gap-2">
        <chip-type v-for="type in pokemon.types" :key="type" :type="type" />
      </div>
    </v-card-text>
  </v-card>
</template>
