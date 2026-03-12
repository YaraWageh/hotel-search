import { create } from 'zustand';
import { SearchFilters, Bounds } from '@/types';

interface SearchState {
    filters: SearchFilters;
    mapBounds: Bounds | null;
    hoveredHotelId: string | null;
    setFilters: (filters: Partial<SearchFilters>) => void;
    setMapBounds: (bounds: Bounds | null) => void;
    setHoveredHotelId: (id: string | null) => void;
}

export const useSearchStore = create<SearchState>((set) => ({
    filters: {
        locationQuery: '',
        checkIn: null,
        checkOut: null,
        adults: 2,
        children: 0,
    },
    mapBounds: null,
    hoveredHotelId: null,
    setFilters: (newFilters) =>
        set((state) => ({ filters: { ...state.filters, ...newFilters } })),
    setMapBounds: (bounds) => set({ mapBounds: bounds }),
    setHoveredHotelId: (id) => set({ hoveredHotelId: id }),
}));
