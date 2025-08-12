const POKEMON_API = "https://pokeapi.co/api/v2/";

const pokemonCache = new Map();

export async function getPokemonList(
  limit: number = 10,
  offset: number = 0,
  signal?: AbortSignal
) {
  try {
    const cacheKey = `pokemonList_${limit}_${offset}`;

    if (pokemonCache.has(cacheKey)) {
      return pokemonCache.get(cacheKey);
    }

    const response = await fetch(
      POKEMON_API + `pokemon?limit=${limit}&offset=${offset}`,
      {
        signal,
      }
    );

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();

    const pokemonWithDetails = await Promise.all(
      data.results.map(async (pokemon: any) => {
        const pokemonData = await getPokemon(pokemon.name, signal);
        return {
          name: pokemonData.name,
          image: pokemonData.sprites.front_default,
          id: pokemonData.id,
          types: pokemonData.types.map((type: any) => type.type.name),
        };
      })
    );

    const result = {
      pokemon: pokemonWithDetails,
      hasMore: data.next !== null,
      total: data.count,
    };

    pokemonCache.set(cacheKey, result);
    return result;
  } catch (error) {
    if (error instanceof Error && error.name === "AbortError") {
      throw new Error("Request was cancelled");
    }
    throw new Error(
      `Failed to fetch pokemon list: ${
        error instanceof Error ? error.message : "Unknown error"
      }`
    );
  }
}

export async function getPokemon(name: string, signal?: AbortSignal) {
  try {
    const response = await fetch(POKEMON_API + "pokemon/" + name, {
      signal,
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    if (error instanceof Error && error.name === "AbortError") {
      throw new Error("Request was cancelled");
    }
    throw new Error(
      `Failed to fetch pokemon ${name}: ${
        error instanceof Error ? error.message : "Unknown error"
      }`
    );
  }
}
