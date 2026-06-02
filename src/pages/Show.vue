<script setup>
import { usePokemonDetailStore } from "@/stores/pokemonDetails";
import { storeToRefs } from "pinia";
import { onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import { computed, watch } from "vue";
import ChipType from "@/components/ChipType.vue";
import PokemonAttr from "@/components/PokemonAttr.vue";
import DetailContainer from "@/components/DetailContainer.vue";
import {
  STAT_COLORS,
  STAT_MAX,
  TYPE_COLORS,
  padDexNum,
  STAT_ABBR,
  getOfficialArtwork,
  capitalize,
} from "@/lib/pokemon-utils";
import { useTheme } from "vuetify";

const theme = useTheme();
const route = useRoute();
const router = useRouter();
const pokemonDetailStore = usePokemonDetailStore();

const { pokemonDetail, loading, evoChain } = storeToRefs(pokemonDetailStore);
const flavorTextEntry = computed(() => {
  const entry = pokemonDetail.value?.speciesData?.flavor_text_entries?.find(
    (entry) => entry.language.name === "en",
  );
  return entry
    ? entry.flavor_text.replace(/\f/g, " ")
    : "No description available.";
});

const pokemonAbilities = computed(() => {
  return pokemonDetail.value?.abilities
    ? pokemonDetail.value.abilities.map((a) => a.ability.name).join(", ")
    : "N/A";
});

const pokemonStats = computed(() => {
  return pokemonDetail.value?.stats.map((stat) => {
    return {
      name: stat.stat.name,
      value: stat.base_stat,
    };
  });
});

const accentColorStyle = computed(() => {
  const color =
    TYPE_COLORS[pokemonDetail.value?.types[0]?.type?.name] ?? "#333";

  const themeColor =
    theme.global.name.value === "light" ? "hsl(100,100%,100%)" : "hsl(0,0%,5%)";

  return `linear-gradient(135deg, ${themeColor} 50%, ${color}18)`;
});

const goToPokemonDetails = (id, name) => {
  router.push({
    path: `/pokemon/${name}`,
    query: { id },
  });
};

watch(
  () => route.query.id,
  (id) => {
    if (id) {
      pokemonDetailStore.fetchPokemonDetails(id);
    }
  },
  { immediate: true },
);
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
  <template v-else>
    <v-row>
      <v-col cols="12" md="6">
        <v-card variant="flat" class="h-100">
          <div
            class="rounded-md border border-border flex items-center justify-center p-8 relative overflow-hidden h-100"
            :style="`background: ${accentColorStyle}`"
          >
            <div class="absolute inset-0 opacity-[0.03]">
              <div
                class="absolute bottom-0 right-0 w-64 h-64 rounded-full border-60 border-current"
                style="transform: translate(30%, 30%)"
              ></div>
            </div>
            <v-img
              :src="getOfficialArtwork(pokemonDetail?.id)"
              class="w-60 h-60 object-contain drop-shadow-2xl relative"
            />
          </div>
        </v-card>
      </v-col>
      <v-col cols="12" md="6">
        <DetailContainer>
          <p class="font-[Nunito] text-[.8rem]">
            {{ padDexNum(pokemonDetail?.id) }}
          </p>
          <h1>{{ capitalize(pokemonDetail?.name ?? "") }}</h1>
          <p class="font-[Nunito] text-[.8rem]">
            {{ flavorTextEntry }}
          </p>

          <div class="d-flex gap-2 mt-4">
            <chip-type
              v-for="type in pokemonDetail?.types"
              :key="type.type.name"
              :type="type.type.name"
            />
          </div>
          <v-row class="mt-2">
            <v-col cols="6">
              <pokemon-attr
                :title="'Height'"
                :icon="'mdi-ruler'"
                :value="`${pokemonDetail?.height / 10} m`"
              />
            </v-col>
            <v-col cols="6">
              <pokemon-attr
                :title="'Weight'"
                :icon="'mdi-weight'"
                :value="`${pokemonDetail?.weight / 10} kg`"
              />
            </v-col>
            <v-col cols="6">
              <pokemon-attr
                :title="'Base Exp'"
                :icon="'mdi-star'"
                :value="pokemonDetail?.base_experience ?? 0"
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
        </DetailContainer>
      </v-col>
    </v-row>
    <v-row>
      <v-col>
        <DetailContainer>
          <p>Stats</p>

          <div class="pa-3">
            <v-row v-for="stat in pokemonStats" class="align-center">
              <v-col class="pa-1" cols="12" md="1">
                <p class="text-[.7rem] mr-3 sm:text-right">
                  {{ STAT_ABBR[stat.name] }}
                </p>
              </v-col>
              <v-col class="pa-1" cols="auto">
                <p class="w-10 font-[Nunito]">{{ stat.value }}</p>
              </v-col>
              <v-col class="pa-1 mr-2 grow">
                <v-progress-linear
                  :model-value="stat.value"
                  :max="STAT_MAX"
                  class="rounded"
                  :color="`${STAT_COLORS[stat.name]}`"
                  height="10"
                />
              </v-col>
            </v-row>
          </div>
          <v-divider class="my-1"></v-divider>
          <v-row class="pa-3 align-center">
            <v-col class="pa-1" cols="4" md="1">
              <p class="text-[.7rem] mr-3 sm:text-right">Total</p>
            </v-col>
            <v-col class="pa-1" cols="1">
              <p class="w-10 font-[Nunito] text-red-500 font-bold">
                {{
                  pokemonStats?.reduce((total, stat) => total + stat.value, 0)
                }}
              </p>
            </v-col>
          </v-row>
        </DetailContainer>
      </v-col>
    </v-row>
    <v-row>
      <v-col>
        <DetailContainer>
          <p>Evolutions</p>
          <div class="d-flex align-center ga-4">
            <template v-for="(evo, index) in evoChain" :key="evo.id">
              <a
                class="d-flex flex-column align-center cursor-pointer"
                @click="goToPokemonDetails(evo.id, evo.name)"
              >
                <v-img :src="evo.sprite" width="150" />
                <p class="font-[Nunito] text-center text-no-wrap">
                  {{ capitalize(evo.name) }}
                </p>
              </a>

              <v-icon
                v-if="index < evoChain.length - 1"
                icon="mdi-arrow-right"
                size="32"
              />
            </template>
          </div>
        </DetailContainer>
      </v-col>
    </v-row>
  </template>
</template>
