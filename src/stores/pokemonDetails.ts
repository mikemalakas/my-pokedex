import { ref } from "vue";
import { defineStore } from "pinia";
import axios from "axios";

export const usePokemonDetailStore = defineStore("pokemonDetail", () => {
  const pokemonDetail = ref([]);
  const loading = ref(false);

  const fetchPokemonDetails = async (id: number) => {
    loading.value = true;
    try {
      const { data } = await axios.get(
        `https://pokeapi.co/api/v2/pokemon/${id}`,
      );
      const speciesResponse = await axios.get(data.species.url);
      data.speciesData = speciesResponse.data;
      pokemonDetail.value = data;
      loading.value = false;
    } catch (error) {
      console.error("Error fetching pokemon details:", error);
    }
  };

  return {
    pokemonDetail,
    loading,
    fetchPokemonDetails,
  };
});
