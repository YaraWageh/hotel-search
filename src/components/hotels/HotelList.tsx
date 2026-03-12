'use client';

import { useCallback, useEffect, useState } from 'react';
import { useHotels } from '@/hooks/useHotels';
import { useSearchStore } from '@/store/useSearchStore';
import HotelCard from './HotelCard';
import HotelCardSkeleton from './HotelCardSkeleton';
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';

import { ErrorBoundary } from 'react-error-boundary';

function HotelListInner() {
    useEffect(() => {
        console.log('🏗️ HotelListInner Mounted');
    }, []);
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

    // Throw to the nearest ErrorBoundary so the "Try Again" UI is shown.
    // Without this, status==='error' falls through to the empty state.
    if (status === 'error') {
        throw error;
    }

    const hotels = data?.pages.flatMap((page) => page.hotels) || [];

    if (hotels.length === 0) {
        return (
            <div className="text-center py-16 bg-white rounded-xl shadow-sm border border-gray-100">
                <h3 className="text-lg font-medium text-gray-900 mb-2">No hotels found in this area</h3>
                <p className="text-gray-500">Try adjusting your filters or zooming out on the map.</p>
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

function ErrorFallback({ error, resetErrorBoundary, isResetting }: { error: Error, resetErrorBoundary: () => void, isResetting: boolean }) {
    return (
        <div className="bg-red-50 p-6 md:p-8 rounded-xl border border-red-100 flex flex-col items-center justify-center text-center space-y-4">
            <div className="bg-red-100 p-3 rounded-full">
                <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            </div>
            <div>
                <h3 className="font-bold text-red-800 text-lg">Failed to load hotels</h3>
                <p className="text-red-600 text-sm mt-1">{error?.message || 'Please check your connection and try again.'}</p>
            </div>
            <button
                onClick={() => resetErrorBoundary()}
                disabled={isResetting}
                className="mt-2 text-sm font-bold bg-white text-red-600 hover:bg-red-100 border border-red-200 px-6 py-2.5 rounded-lg shadow-sm transition-all focus:ring-4 focus:ring-red-100 outline-none disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
            >
                {isResetting ? (
                    <>
                        <div className="w-4 h-4 border-2 border-red-600 border-t-transparent rounded-full animate-spin"></div>
                        <span>Retrying...</span>
                    </>
                ) : (
                    <span>Try Again</span>
                )}
            </button>
        </div>
    );
}

import { useQueryErrorResetBoundary, useQueryClient } from '@tanstack/react-query';

export default function HotelList() {
    const { reset } = useQueryErrorResetBoundary();
    const queryClient = useQueryClient();
    const [retryCount, setRetryCount] = useState(0);
    const [isResetting, setIsResetting] = useState(false);

    const handleReset = useCallback(() => {
        setIsResetting(true);
        console.log('🔄 Error Boundary Resetting...');

        setTimeout(() => {
            reset(); // allow react-query to retry
            // removeQueries wipes the cache entry completely so the remounted
            // component starts with status==='pending', not status==='error'
            queryClient.removeQueries({ queryKey: ['hotels'] });
            setRetryCount(c => c + 1); // remount HotelListInner
            setIsResetting(false);
        }, 600);
    }, [reset, queryClient]);

    // Auto-retry when coming back online
    useEffect(() => {
        const handleOnline = () => {
            console.log('🌐 Back online! Auto-retrying...');
            handleReset();
        };

        window.addEventListener('online', handleOnline);
        return () => window.removeEventListener('online', handleOnline);
    }, [handleReset]);

    return (
        <ErrorBoundary
            fallbackRender={({ error }: any) => (
                <ErrorFallback
                    error={error as Error}
                    resetErrorBoundary={handleReset}
                    isResetting={isResetting}
                />
            )}
        >
            <HotelListInner key={retryCount} />
        </ErrorBoundary>
    );
}
