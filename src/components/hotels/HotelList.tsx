'use client';

import {  useEffect } from 'react';
import { useHotels } from '@/hooks/useHotels';
import { useSearchStore } from '@/store/useSearchStore';
import HotelCard from './HotelCard';
import HotelCardSkeleton from './HotelCardSkeleton';
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';


function HotelListInner() {
    const { data, fetchNextPage, hasNextPage, isFetchingNextPage, status, error } = useHotels();
    const setHoveredHotelId = useSearchStore(state => state.setHoveredHotelId);
    const hoveredHotelId = useSearchStore(state => state.hoveredHotelId);

    const [isIntersecting, setRef] = useIntersectionObserver({ threshold: 0, rootMargin: '100px' });

    useEffect(() => {
        if (isIntersecting && hasNextPage && !isFetchingNextPage) {
            fetchNextPage();
        }
    }, [isIntersecting, hasNextPage, isFetchingNextPage, fetchNextPage]);

    if (status === 'pending') {
        return (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
                {[1, 2, 3, 4].map((i) => (
                    <HotelCardSkeleton key={i} />
                ))}
            </div>
        );
    }

    
    if (status === 'error') {
        throw error;
    }

    const hotels = data?.pages.flatMap((page) => page.hotels) || [];

    if (hotels.length === 0) {
        return (
            <div className="text-center py-16 bg-white rounded-xl shadow-sm border border-gray-100">
                <h3 className="text-lg font-medium text-gray-900 mb-2">No hotels found in this area</h3>
                <p className="text-gray-500">Try adjusting your search or zooming out on the map.</p>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
                {hotels.map((hotel) => (
                    <HotelCard
                        key={hotel.id}
                        hotel={hotel}
                        isActive={hoveredHotelId === hotel.id}
                        onMouseEnter={() => setHoveredHotelId(hotel.id)}
                        onMouseLeave={() => setHoveredHotelId(null)}
                    />
                ))}
            </div>

            {/* Infinite Scroll Trigger Node */}
            <div ref={setRef} className="py-8 flex justify-center w-full">
                {isFetchingNextPage ? (
                    <div className="flex space-x-2 items-center">
                        <div className="w-2.5 h-2.5 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                        <div className="w-2.5 h-2.5 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                        <div className="w-2.5 h-2.5 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                    </div>
                ) : hasNextPage ? (
                    <button
                        onClick={() => fetchNextPage()}
                        className="text-sm text-gray-500 font-medium tracking-wide uppercase hover:text-blue-600 transition-colors cursor-pointer"
                    >
                        Scroll to load more
                    </button>
                ) : (
                    <span className="text-sm text-gray-400">You've reached the end</span>
                )}
            </div>
        </div>
    );
}

import { HotelListErrorBoundary } from './HotelListError';

export default function HotelList() {
    return (
        <HotelListErrorBoundary>
            <HotelListInner />
        </HotelListErrorBoundary>
    );
}
