import { Hotel, SearchFilters, Bounds } from '@/types';

export const fetchHotels = async (
    pageParam: number,
    filters: SearchFilters,
    bounds: Bounds | null
): Promise<{ hotels: Hotel[], nextPage: number | null }> => {

    try {
        const res = await fetch('/api/hotels', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ pageParam, filters, bounds }),
            cache: 'no-store'
        });

        if (!res.ok) {
            throw new Error(`Server error: ${res.status}`);
        }

        const data = await res.json();
        return data;
    } catch (error) {
        throw error;
    }
};
