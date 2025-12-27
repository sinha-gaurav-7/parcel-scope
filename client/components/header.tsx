"use client";

import Link from "next/link";
import { MapPin, Heart, Menu } from "lucide-react";
import { SearchBar } from "./SearchBar";
import { useFavorites } from "@/hooks/use-favorites";

export function Header() {
  const { favoriteIds } = useFavorites();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white shadow-sm">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 gap-4">
        {/* Logo Section */}
        <Link
          href="/"
          className="flex items-center space-x-2 hover:opacity-80 transition"
        >
          <MapPin className="h-6 w-6 text-blue-600" />
          <span className="text-xl font-bold text-gray-900">ParcelScope</span>
        </Link>

        {/* Search Bar - Center (Desktop) */}
        <div className="hidden md:flex flex-1 max-w-2xl mx-8">
          <SearchBar />
        </div>

        {/* Navigation - Desktop */}
        <nav className="hidden md:flex items-center space-x-6">
          <Link
            href="/"
            className="text-sm font-medium text-gray-700 hover:text-blue-600 transition"
          >
            Explore
          </Link>
          <Link
            href="/saved"
            className="flex items-center space-x-1 text-sm font-medium text-gray-700 hover:text-blue-600 transition relative"
          >
            <Heart className="h-4 w-4" />
            <span>Saved</span>
            {/* Badge Count */}
            {favoriteIds.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-semibold">
                {favoriteIds.length}
              </span>
            )}
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <button className="md:hidden p-2 hover:bg-gray-100 rounded-lg transition">
          <Menu className="h-6 w-6 text-gray-700" />
        </button>
      </div>

      {/* Mobile Search Bar */}
      <div className="md:hidden border-t px-4 py-3">
        <SearchBar />
      </div>
    </header>
  );
}
