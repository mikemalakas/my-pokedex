import { ref } from "vue";
import { defineStore } from "pinia";
import axios from "axios";

interface EvolutionPokemon {
  name: string;
  id: string;
  sprite: string;
}

export const usePokemonDetailStore = defineStore("pokemonDetail", () => {
  const pokemonDetail = ref(null);
  const loading = ref(false);
  const evoChain = ref<EvolutionPokemon[] | null>(null);

  const fetchPokemonDetails = async (id: number) => {
    loading.value = true;
    try {
      const { data } = await axios.get(
        `https://pokeapi.co/api/v2/pokemon/${id}`,
      );
      const speciesData = await axios.get(data.species.url);
      data.speciesData = speciesData.data;
      pokemonDetail.value = data;
      loading.value = false;
      if (speciesData.data.evolution_chain?.url) {
        const evoChainData = await axios.get(
          speciesData.data.evolution_chain.url,
        );
        evoChain.value = await parseEvoChain(evoChainData.data.chain);
      }
    } catch (error) {
      console.error("Error fetching pokemon details:", error);
    } finally {
      loading.value = false;
    }
  };

  async function parseEvoChain(chain: any) {
    const result = [];
    let current = chain;
    while (current) {
      const name = current.species.name;
      const id = current.species.url.split("/").filter(Boolean).pop();
      const sprite = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;
      result.push({ name, id, sprite });
      current = current.evolves_to?.[0];
    }
    return result;
  }

  return {
    pokemonDetail,
    loading,
    evoChain,
    fetchPokemonDetails,
  };
});
