<script setup>
import { usePokemonsStore } from "@/stores/pokemons";
import PokemonCard from "@/components/PokemonCard.vue";
import { computed, onMounted, ref, watch } from "vue";
import { storeToRefs } from "pinia";

const pokemonStore = usePokemonsStore();

const {
  paginatedPokemonsData,
  page,
  loading,
  typeOptions,
  typeFilter,
  totalItems,
  itemsPerPage,
  searchQuery,
} = storeToRefs(pokemonStore);

const availableTypes = computed(() => {
  return typeOptions.value.filter(
    (type) => !["unknown", "shadow", "stellar"].includes(type),
  );
});

const totalPages = computed(() =>
  Math.ceil(totalItems.value / itemsPerPage.value),
);

watch(page, () => {
  pokemonStore.fetchPaginatedPokemons();
});
watch(searchQuery, () => {
  pokemonStore.fetchPaginatedPokemons();
});

watch(typeFilter, () => {
  pokemonStore.fetchPaginatedPokemons();
});
onMounted(() => {
  pokemonStore.fetchPaginatedPokemons();
  pokemonStore.fetchAllTypes();
});
</script>

<template>
  <h1 class="text-lg font-bold">Pokedex</h1>
  <p class="font-[Nunito]">Welcome to the Pokedex!</p>
  <v-row class="gap-1 justify-center my-5">
    <v-chip
      v-for="type in availableTypes"
      :key="type"
      :text="type"
      density="compact"
      label
      :class="
        typeFilter === type
          ? `border-lg type-${type} font-weight-bold`
          : `type-${type}`
      "
      class="poke-type"
      @click="typeFilter = typeFilter === type ? '' : type"
    />
  </v-row>

  <v-row class="justify-center my-5 px-3">
    <v-text-field
      v-model="searchQuery"
      label="Search Pokémon..."
      clearable
      hide-details
      variant="outlined"
      density="compact"
      prepend-inner-icon="mdi-magnify"
    />
  </v-row>

  <div v-if="loading" class="h-screen d-flex align-center justify-center">
    <v-progress-circular indeterminate color="primary" />
  </div>
  <v-row v-else class="my-10 pa-0">
    <v-col
      cols="12"
      md="3"
      sm="4"
      v-for="pokemon in paginatedPokemonsData"
      class="d-flex justify-center"
      :key="pokemon.id"
    >
      <PokemonCard :pokemon="pokemon" />
    </v-col>
  </v-row>

  <div class="d-flex justify-center mt-5">
    <v-pagination
      density="compact"
      v-model="page"
      :length="totalPages"
      :total-visible="8"
    />
  </div>
</template>
