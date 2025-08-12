"use client";
import { PokemonGrid } from "@/components/pokemon-grid";
import { PokemonGridSkeleton } from "@/components/pokemon-skeleton";
import { ErrorDisplay } from "@/components/error-display";
import { getPokemonList } from "@/lib/pokemonAPI";
import { useState, useEffect, useCallback } from "react";
import { useFavorites } from "@/lib/useFavorites";

interface Pokemon {
  name: string;
  image: string;
  id: number;
  types: string[];
}

export default function Home() {
  const [pokemonList, setPokemonList] = useState<Pokemon[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasMore, setHasMore] = useState(true);
  const [currentPage, setCurrentPage] = useState(0);
  const { favorites, toggleFavorite, isFavorite } = useFavorites();

  const ITEMS_PER_PAGE = 15;

  const fetchPokemon = async (page: number = 0, signal?: AbortSignal) => {
    try {
      if (page === 0) {
        setIsLoading(true);
        setError(null);
      } else {
        setIsLoadingMore(true);
      }

      const offset = page * ITEMS_PER_PAGE;
      const data = await getPokemonList(ITEMS_PER_PAGE, offset, signal);

      if (page === 0) {
        setPokemonList(data.pokemon);
      } else {
        setPokemonList((prev) => [...prev, ...data.pokemon]);
      }

      setHasMore(data.hasMore);
      setCurrentPage(page);
    } catch (err) {
      if (err instanceof Error && err.message !== "Request was cancelled") {
        setError(err.message);
      }
    } finally {
      setIsLoading(false);
      setIsLoadingMore(false);
    }
  };

  const loadMore = useCallback(() => {
    if (!isLoadingMore && hasMore) {
      fetchPokemon(currentPage + 1);
    }
  }, [currentPage, hasMore, isLoadingMore]);

  useEffect(() => {
    const abortController = new AbortController();
    fetchPokemon(0, abortController.signal);

    return () => {
      abortController.abort();
    };
  }, []);

  const handleRetry = () => {
    fetchPokemon(0);
  };

  if (isLoading) {
    return (
      <div>
        <div className="text-center py-6">
          <h3 className="text-2xl py-6 text-center">
            Search For Your Pokemon!
          </h3>
          <div className="mb-6">
            <h3 className="text-3xl pt-12 pb-6 text-center">
              Loading Pokemon...
            </h3>
          </div>
        </div>
        <PokemonGridSkeleton />
      </div>
    );
  }

  if (error) {
    return <ErrorDisplay message={error} onRetry={handleRetry} />;
  }

  return (
    <PokemonGrid
      pokemonList={pokemonList}
      favorites={favorites}
      toggleFavorite={toggleFavorite}
      isFavorite={isFavorite}
      hasMore={hasMore}
      isLoadingMore={isLoadingMore}
      onLoadMore={loadMore}
    />
  );
}
