export function PokemonSkeleton() {
  return (
    <div className="group rounded-lg border border-transparent m-3 px-5 py-4 transition-colors dark:border-gray-500 hover:border-gray-300 hover:bg-gray-600 relative animate-pulse">
      {/* Favorite button skeleton */}
      <div className="absolute top-2 right-2 w-5 h-5 bg-gray-400 rounded-full"></div>

      <div className="flex flex-col items-center">
        {/* Image skeleton */}
        <div className="relative w-24 h-24 mb-3 bg-gray-400 rounded"></div>

        {/* Name skeleton */}
        <div className="h-6 bg-gray-400 rounded w-20"></div>
      </div>
    </div>
  );
}

export function PokemonGridSkeleton() {
  return (
    <div className="mb-32 grid text-center lg:mb-0 lg:grid-cols-3 lg:text-left">
      {Array.from({ length: 9 }).map((_, index) => (
        <PokemonSkeleton key={index} />
      ))}
    </div>
  );
}
