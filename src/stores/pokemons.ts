import { ref } from "vue";
import { defineStore } from "pinia";
import axios from "axios";

export const usePokemonsStore = defineStore("pokemons", () => {
  const allPokemonsData = ref([]);
  const pokemonsByTypeData = ref([]);
  const paginatedPokemonsData = ref([]);
  const searchQuery = ref("");
  const typeFilter = ref("");
  const typeOptions = ref([]);
  const totalItems = ref(0);

  const page = ref(1);
  const itemsPerPage = ref(25);

  const loading = ref(false);

  const fetchAllPokemons = async () => {
    try {
      const { data } = await axios.get(
        "https://pokeapi.co/api/v2/pokemon?limit=100000&offset=0",
      );

      allPokemonsData.value = data.results;
      totalItems.value = data.count;
    } catch (error) {
      console.error("Error fetching all pokemons:", error);
    }
  };

  const fetchAllTypes = async () => {
    try {
      const { data } = await axios.get(
        "https://pokeapi.co/api/v2/type?limit=100000&offset=0",
      );

      typeOptions.value = data.results.map((type) => type.name);
    } catch (error) {
      console.error("Error fetching all types:", error);
    }
  };

  const fetchPokemonByType = async (type: string) => {
    try {
      const { data } = await axios.get(
        `https://pokeapi.co/api/v2/type/${type}`,
      );
      pokemonsByTypeData.value = data.pokemon.map((p) => p.pokemon);
    } catch (error) {
      console.error("Error fetching pokemon by type:", error);
    }
  };

  const fetchPaginatedPokemons = async () => {
    if (!allPokemonsData.value.length) {
      await fetchAllPokemons();
    }

    if (typeFilter.value) {
      await fetchPokemonByType(typeFilter.value);
    }

    loading.value = true;

    try {
      let pokemons = typeFilter.value
        ? [...pokemonsByTypeData.value]
        : [...allPokemonsData.value];

      totalItems.value = pokemons.length;

      // Search filter
      if (searchQuery.value) {
        pokemons = pokemons.filter((pokemon) =>
          pokemon.name.toLowerCase().includes(searchQuery.value.toLowerCase()),
        );
      }

      const offset = (page.value - 1) * itemsPerPage.value;

      const currentPokemons = pokemons.slice(
        offset,
        offset + itemsPerPage.value,
      );

      // Fetch pokemon details
      let pokemonDetails = await Promise.all(
        currentPokemons.map(async (pokemon) => {
          const { data } = await axios.get(pokemon.url);

          return {
            id: data.id,
            name: data.name,
            image: data.sprites.front_default,
            types: data.types.map((type) => type.type.name),
          };
        }),
      );

      paginatedPokemonsData.value = pokemonDetails;
    } catch (error) {
      console.error("Error fetching paginated pokemons:", error);
    } finally {
      loading.value = false;
    }
  };

  return {
    allPokemonsData,
    pokemonsByTypeData,
    paginatedPokemonsData,
    searchQuery,
    typeOptions,
    totalItems,
    typeFilter,
    page,
    itemsPerPage,
    loading,
    fetchAllPokemons,
    fetchAllTypes,
    fetchPokemonByType,
    fetchPaginatedPokemons,
  };
});
