<script setup>
import { useTheme } from "vuetify";
import { usePokemonsStore } from "@/stores/pokemons";
import { storeToRefs } from "pinia";
import { watch } from "vue";

const pokemonStore = usePokemonsStore();

const { searchQuery } = storeToRefs(pokemonStore);

const theme = useTheme();

const toggleTheme = () => {
  theme.global.name.value =
    theme.global.name.value === "light" ? "dark" : "light";
};

watch(searchQuery, () => {
  pokemonStore.fetchPaginatedPokemons();
});
</script>

<template>
  <v-app-bar scroll-behavior="hide" elevation="0" color="header" class="px-10">
    <v-container class="d-flex align-center justify-between">
      <v-img
        src="https://vanilla-web-pokedex.pages.dev/assets/images/pokedex-logo.png"
        max-width="150"
        class="mx-auto"
        cover
      />

      <v-btn icon @click="toggleTheme">
        <v-icon>
          {{
            theme.global.name.value === "light"
              ? "mdi-weather-night"
              : "mdi-white-balance-sunny"
          }}
        </v-icon>
      </v-btn>
    </v-container>
  </v-app-bar>
</template>
