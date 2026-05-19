<script setup>
import { usePokemonDetailStore } from "@/stores/pokemonDetails";
import { storeToRefs } from "pinia";
import { onMounted } from "vue";
import { useRoute } from "vue-router";
import { computed } from "vue";
import ChipType from "@/components/ChipType.vue";
import PokemonAttr from "@/components/PokemonAttr.vue";

const route = useRoute();
const pokemonDetailStore = usePokemonDetailStore();

const { pokemonDetail, loading } = storeToRefs(pokemonDetailStore);
const flavorTextEntry = computed(() => {
  const entry = pokemonDetail.value.speciesData?.flavor_text_entries?.find(
    (entry) => entry.language.name === "en",
  );
  return entry
    ? entry.flavor_text.replace(/\f/g, " ")
    : "No description available.";
});

const pokemonAbilities = computed(() => {
  return pokemonDetail.value.abilities
    ? pokemonDetail.value.abilities.map((a) => a.ability.name).join(", ")
    : "N/A";
});

onMounted(() => {
  pokemonDetailStore.fetchPokemonDetails(route.query.id);
});
</script>

<template>
  <v-row class="py-5">
    <v-btn
      to="/"
      variant="text"
      prepend-icon="mdi-arrow-left"
      size="x-small"
      text="Back"
    />
  </v-row>
  <div v-if="loading" class="h-screen d-flex align-center justify-center">
    <v-progress-circular indeterminate color="primary" />
  </div>
  <v-row v-else>
    <v-col cols="12" md="6">
      <v-card variant="flat" class="h-100">
        <div
          class="rounded-md border border-border flex items-center justify-center p-8 relative overflow-hidden h-100"
        >
          <div class="absolute inset-0 opacity-[0.03]">
            <div
              class="absolute bottom-0 right-0 w-64 h-64 rounded-full border-60 border-current"
              style="transform: translate(30%, 30%)"
            ></div>
          </div>
          <v-img
            :src="
              pokemonDetail.sprites?.other['official-artwork']['front_default']
            "
            class="w-60 h-60 object-contain drop-shadow-2xl relative"
          />
        </div>
      </v-card>
    </v-col>
    <v-col cols="12" md="6">
      <v-card variant="flat" class="h-100">
        <div
          class="rounded-md border border-border pa-2 relative overflow-hidden"
        >
          <p class="font-[Nunito] text-[.8rem]">
            #{{ String(pokemonDetail.id).padStart(3, "0") }}
          </p>
          <h1>{{ pokemonDetail.name }}</h1>
          <p class="font-[Nunito] text-[.8rem]">
            {{ flavorTextEntry }}
          </p>

          <div class="d-flex gap-2 mt-4">
            <chip-type
              v-for="type in pokemonDetail.types"
              :key="type.type.name"
              :type="type.type.name"
            />
          </div>
          <v-row class="mt-2">
            <v-col cols="6">
              <pokemon-attr
                :title="'Height'"
                :icon="'mdi-ruler'"
                :value="`${pokemonDetail.height / 10} m`"
              />
            </v-col>
            <v-col cols="6">
              <pokemon-attr
                :title="'Weight'"
                :icon="'mdi-weight'"
                :value="`${pokemonDetail.weight / 10} kg`"
              />
            </v-col>
            <v-col cols="6">
              <pokemon-attr
                :title="'Base Exp'"
                :icon="'mdi-star'"
                :value="pokemonDetail.base_experience"
              />
            </v-col>
            <v-col cols="6">
              <pokemon-attr
                :title="'Abilities'"
                :icon="'mdi-flash'"
                :value="pokemonAbilities"
              />
            </v-col>
          </v-row>
        </div>
      </v-card>
    </v-col>
  </v-row>
</template>
