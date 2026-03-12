import { NextResponse } from 'next/server';
import { Hotel, SearchFilters, Bounds } from '@/types';

// Mock data generator
const mockHotels: Hotel[] = Array.from({ length: 150 }).map((_, i) => ({
    id: `hotel-${i + 1}`,
    name: `Luxury Stays ${i + 1}`,
    rating: Number((3 + Math.random() * 2).toFixed(1)),
    pricePerNight: Math.floor(Math.random() * 400) + 80,
    image: `https://images.unsplash.com/photo-${i % 4 === 0 ? '1566073771259-6a8506099945' :
        i % 4 === 1 ? '1582719508461-905c673771fd' :
            i % 4 === 2 ? '1520250497591-112f2f40a3f4' :
                '1564501049412-61c2a3083791'
        }?auto=format&fit=crop&q=80&w=600`,
    description: `A wonderful and relaxing stay at Luxury Stays ${i + 1} with great amenities.`,
    location: {
        // Center around NY for mock, with some spread
        lat: 40.7128 + (Math.random() - 0.5) * 0.5,
        lng: -74.0060 + (Math.random() - 0.5) * 0.5,
    }
}));

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { pageParam = 0, filters, bounds } = body as { pageParam: number, filters: SearchFilters, bounds: Bounds | null };

        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, Math.random() * 500 + 400));

        let filtered = mockHotels;

        // Search filter
        if (filters?.locationQuery) {
            const q = filters.locationQuery.toLowerCase();
            filtered = filtered.filter(h => h.name.toLowerCase().includes(q));
        }

        // Map Bounds filter
        if (bounds) {
            filtered = filtered.filter(h =>
                h.location.lat >= bounds.south && h.location.lat <= bounds.north &&
                h.location.lng >= bounds.west && h.location.lng <= bounds.east
            );
        }

        const PAGE_SIZE = 10;
        const start = pageParam * PAGE_SIZE;
        const end = start + PAGE_SIZE;
        const paginated = filtered.slice(start, end);

        return NextResponse.json({
            hotels: paginated,
            nextPage: end < filtered.length ? pageParam + 1 : null,
        });
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch hotels' }, { status: 500 });
    }
}
