"use client";
import { PokemonCard } from "@/components/pokemon-card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { useState, useEffect, useCallback, useRef } from "react";

interface Pokemon {
  name: string;
  image: string;
  id: number;
  types: string[];
}

interface PokemonGridProps {
  pokemonList: Pokemon[];
  favorites: string[];
  toggleFavorite: (pokemonName: string) => void;
  isFavorite: (pokemonName: string) => boolean;
  hasMore: boolean;
  isLoadingMore: boolean;
  onLoadMore: () => void;
}

export function PokemonGrid({
  pokemonList,
  favorites,
  toggleFavorite,
  isFavorite,
  hasMore,
  isLoadingMore,
  onLoadMore,
}: PokemonGridProps) {
  const [searchText, setSearchText] = useState("");
  const [debouncedSearchText, setDebouncedSearchText] = useState("");
  const [selectedType, setSelectedType] = useState("all");
  const [sortBy, setSortBy] = useState("id");
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const searchTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current);
    }

    searchTimeoutRef.current = setTimeout(() => {
      setDebouncedSearchText(searchText);
    }, 500);

    return () => {
      if (searchTimeoutRef.current) {
        clearTimeout(searchTimeoutRef.current);
      }
    };
  }, [searchText]);

  const allTypes = Array.from(
    new Set(pokemonList.flatMap((pokemon: Pokemon) => pokemon.types || []))
  ).sort();

  const searchFilter = useCallback(
    (pokemonList: Pokemon[]) => {
      let filtered = pokemonList.filter((pokemon: Pokemon) =>
        pokemon.name.toLowerCase().includes(debouncedSearchText.toLowerCase())
      );

      if (selectedType !== "all") {
        filtered = filtered.filter(
          (pokemon: Pokemon) =>
            pokemon.types && pokemon.types.includes(selectedType)
        );
      }

      if (showFavoritesOnly) {
        filtered = filtered.filter((pokemon: Pokemon) =>
          isFavorite(pokemon.name)
        );
      }

      filtered.sort((a: Pokemon, b: Pokemon) => {
        if (sortBy === "name") {
          return a.name.localeCompare(b.name);
        } else if (sortBy === "id") {
          return a.id - b.id;
        }
        return 0;
      });

      return filtered;
    },
    [debouncedSearchText, selectedType, sortBy, showFavoritesOnly, isFavorite]
  );

  const filteredPokemonList = searchFilter(pokemonList);

  return (
    <>
      <div>
        <h3 className="text-2xl py-6 text-center">Search For Your Pokemon!</h3>
        <div className="grid w-full max-w-sm items-center gap-1.5 mx-auto mb-6">
          <Label htmlFor="pokemonName">Pokemon Name</Label>
          <Input
            type="text"
            value={searchText}
            id="pokemonName"
            placeholder="Charizard, Pikachu, etc."
            onChange={(e) => setSearchText(e.target.value)}
          />
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-6">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="typeFilter">Filter by Type</Label>
            <select
              id="typeFilter"
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="px-3 py-2 border rounded-md transition-colors dark:border-gray-500 hover:border-gray-300 hover:bg-gray-600"
            >
              <option value="all">All Types</option>
              {allTypes.map((type: string) => (
                <option key={type} value={type}>
                  {type.charAt(0).toUpperCase() + type.slice(1)}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="sortBy">Sort by</Label>
            <select
              id="sortBy"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-2 border rounded-md transition-colors dark:border-gray-500 hover:border-gray-300 hover:bg-gray-600"
            >
              <option value="id">ID</option>
              <option value="name">Name</option>
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="favoritesFilter">Favorites</Label>
            <button
              onClick={() => setShowFavoritesOnly(!showFavoritesOnly)}
              className={`px-3 py-2 border rounded-md transition-colors ${
                showFavoritesOnly
                  ? "bg-grey-500 text-white border-red-500"
                  : "dark:border-gray-500 hover:border-gray-300 hover:bg-gray-600"
              }`}
            >
              {showFavoritesOnly ? "Show All" : "Favorites Only"}
            </button>
          </div>
        </div>

        <h3 className="text-3xl pt-12 pb-6 text-center">Pokemon Collection</h3>
      </div>

      <div className="mb-32 grid text-center lg:mb-0 lg:grid-cols-3 lg:text-left">
        {filteredPokemonList.map((pokemon: Pokemon) => {
          return (
            <PokemonCard
              key={pokemon.name}
              name={pokemon.name}
              image={pokemon.image}
              isFavorite={isFavorite(pokemon.name)}
              onToggleFavorite={toggleFavorite}
            />
          );
        })}
      </div>

      {/* Load More Section */}
      {!showFavoritesOnly && hasMore && (
        <div className="text-center mb-8">
          <button
            onClick={onLoadMore}
            disabled={isLoadingMore}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
          >
            {isLoadingMore ? (
              <div className="flex items-center gap-2">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                Loading more...
              </div>
            ) : (
              "Load More Pokemon"
            )}
          </button>
        </div>
      )}

      {/* Show total count */}
      <div className="text-center text-gray-600 dark:text-gray-400 mb-8">
        Showing {filteredPokemonList.length} pokemon
        {!showFavoritesOnly && hasMore && ` (${pokemonList.length} loaded)`}
      </div>
    </>
  );
}
