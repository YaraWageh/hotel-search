import { Hotel, SearchFilters, Bounds } from '@/types';

export const fetchHotels = async (
    pageParam: number,
    filters: SearchFilters,
    bounds: Bounds | null
): Promise<{ hotels: Hotel[], nextPage: number | null }> => {
    console.log('🔄 Fetching hotels...', { pageParam, online: navigator.onLine });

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
            console.error('❌ Server responded with error:', res.status);
            throw new Error(`Server error: ${res.status}`);
        }

        const data = await res.json();
        console.log('✅ Fetch successful:', data.hotels?.length, 'hotels found');
        return data;
    } catch (error) {
        console.error('❌ Fetch failed:', error);
        throw error;
    }
};
