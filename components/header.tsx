"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowLeft } from "lucide-react";

export function Header() {
  const pathname = usePathname();
  const isPokemonPage = pathname !== "/";

  if (isPokemonPage) {
    return (
      <Link
        href="/"
        className="flex items-center gap-2 hover:opacity-80 transition-opacity"
      >
        <ArrowLeft className="h-6 w-6" />
        <span className="text-lg font-medium">Back to Pokedex</span>
      </Link>
    );
  }

  return (
    <Link href="/">
      <h2 className="text-2xl font-bold tracking-[-.01em] text-foreground">
        Pokedex Explorer
      </h2>
    </Link>
  );
}
