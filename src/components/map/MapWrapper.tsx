'use client';

import dynamic from 'next/dynamic';

const Map = dynamic(() => import('@/components/map/Map'), {
    ssr: false,
    loading: () => (
        <div className="w-full h-full flex flex-col items-center justify-center bg-gray-50 text-gray-400 p-8 text-center space-y-4 border border-gray-100 rounded-2xl">
            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-gray-400"></div>
            <p className="font-medium animate-pulse">Loading Google Maps...</p>
        </div>
    )
});

export default function MapWrapper() {
    return <Map />;
}
