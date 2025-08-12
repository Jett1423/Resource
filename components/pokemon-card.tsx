import Link from "next/link";
import { PokemonImage } from "./pokemon-image";
import { Heart } from "lucide-react";

interface PokemonCardProps {
  name: string;
  image: string;
  isFavorite: boolean;
  onToggleFavorite: (name: string) => void;
}

export function PokemonCard({
  name,
  image,
  isFavorite,
  onToggleFavorite,
}: PokemonCardProps) {
  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.preventDefault();
    onToggleFavorite(name);
  };

  return (
    <Link
      className="group rounded-lg border border-transparent m-3 px-5 py-4 transition-colors dark:border-gray-500 hover:border-gray-300 hover:bg-gray-600 relative"
      href={name}
      key={name + "Card"}
      rel="noopener noreferrer"
    >
      <button
        onClick={handleFavoriteClick}
        className="absolute top-2 right-2 p-1 rounded-full hover:bg-gray-700 transition-colors"
        aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
      >
        <Heart
          className={`w-5 h-5 ${
            isFavorite ? "fill-red-500 text-red-500" : "text-gray-400"
          }`}
        />
      </button>

      <div className="flex flex-col items-center">
        <div className="relative w-24 h-24 mb-3">
          <PokemonImage image={image} name={name} />
        </div>
        <h2 className="text-2xl font-semibold capitalize">{name}</h2>
      </div>
    </Link>
  );
}
