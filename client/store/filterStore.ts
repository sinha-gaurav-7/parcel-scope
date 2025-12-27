import { create } from 'zustand';
import { ZoningType } from '@/types/parcel';

interface FilterState {
  // Filter values
  minPrice: number;
  maxPrice: number;
  minSize: number;
  maxSize: number;
  zoningTypes: ZoningType[];
  searchQuery: string;

  // Actions to update filters
  setMinPrice: (price: number) => void;
  setMaxPrice: (price: number) => void;
  setMinSize: (size: number) => void;
  setMaxSize: (size: number) => void;
  setZoningTypes: (types: ZoningType[]) => void;
  setSearchQuery: (query: string) => void;
  clearFilters: () => void;
}

const defaultFilters = {
  minPrice: 0,
  maxPrice: 2000000,
  minSize: 0,
  maxSize: 10,
  zoningTypes: [] as ZoningType[],
  searchQuery: '',
};

export const useFilterStore = create<FilterState>((set) => ({
  // Initial state
  ...defaultFilters,

  // Actions
  setMinPrice: (price) => set({ minPrice: price }),
  setMaxPrice: (price) => set({ maxPrice: price }),
  setMinSize: (size) => set({ minSize: size }),
  setMaxSize: (size) => set({ maxSize: size }),
  setZoningTypes: (types) => set({ zoningTypes: types }),
  setSearchQuery: (query) => set({ searchQuery: query }),
  clearFilters: () => set(defaultFilters),
}));